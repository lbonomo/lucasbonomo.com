#!/usr/bin/env bash
set -euo pipefail

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
PROJECT_ROOT="$(cd "$SCRIPT_DIR/.." && pwd)"

# Configuración
ip=45.152.44.24
port=65002
user=u112496268
domain=lucasbonomo.com
public_dir=/home/$user/domains/$domain/public_html
db_name=u112496268_IgTgF
db_user=u112496268_WEq0k
db_password=KPdSyDg1N8
db_host=127.0.0.1
dump_file=/home/$user/$domain-dump.sql

CACHE_DIR="$PROJECT_ROOT/tools/db/cache"
CACHE_RETENTION_DAYS=7
TODAY="$(date +%Y-%m-%d)"
LOCAL_DUMP="$CACHE_DIR/${domain}-${TODAY}.sql"
LOCAL_DUMP_REL="tools/db/cache/${domain}-${TODAY}.sql"
UPLOADS_DIR="$PROJECT_ROOT/uploads"
FORCE_DOWNLOAD=0

usage() {
	cat <<EOF
Uso: $(basename "$0") [opciones]

Sincroniza la base de datos y uploads desde producción a Lando. Las descargas
del dump de base de datos se cachean por día en tools/db/cache/ y se conservan
durante siete días. Los uploads se sincronizan en cada ejecución.

  -f, --force, --no-cache   Fuerza una nueva descarga desde producción.
  -h, --help                Muestra esta ayuda.
EOF
}

while [[ $# -gt 0 ]]; do
	case "$1" in
		-f|--force|--no-cache) FORCE_DOWNLOAD=1 ;;
		-h|--help) usage; exit 0 ;;
		*) echo "Error: opción desconocida '$1'." >&2; usage >&2; exit 1 ;;
	esac
	shift
done

mkdir -p "$CACHE_DIR"
TMP_DUMP=""
cleanup() {
	if [[ -n "$TMP_DUMP" && -f "$TMP_DUMP" ]]; then
		rm -f "$TMP_DUMP"
	fi
}
trap cleanup EXIT

sanitize_dump() {
	local file="$1"
	# La directiva sandbox de MariaDB reciente puede fallar en clientes antiguos.
	if head -n 5 "$file" | grep -q "enable the sandbox mode"; then
		sed -i -E '/^\/\*M?!999999\\- enable the sandbox mode \*\//d' "$file"
	fi
}

if [[ "$FORCE_DOWNLOAD" -eq 0 && -s "$LOCAL_DUMP" ]]; then
	echo "[cache] Usando dump de base de datos del día $TODAY ($LOCAL_DUMP_REL)."
	sanitize_dump "$LOCAL_DUMP"
else
	echo "Creating database dump from production server..."
	if ! ssh -p "$port" "$user@$ip" "MYSQL_PWD='$db_password' mysqldump --host='$db_host' --user='$db_user' --add-drop-table '$db_name' > '$dump_file'"; then
		echo "Error creating database dump from production server." >&2
		exit 1
	fi

	echo "Syncing database dump from production server..."
	TMP_DUMP="${LOCAL_DUMP}.tmp.$$"
	if ! rsync -avz --progress -e "ssh -p $port" "$user@$ip:$dump_file" "$TMP_DUMP"; then
		echo "Error syncing database dump from production server." >&2
		exit 1
	fi
	if [[ ! -s "$TMP_DUMP" ]]; then
		echo "Error: downloaded database dump is empty." >&2
		exit 1
	fi
	sanitize_dump "$TMP_DUMP"
	if [[ ! -s "$TMP_DUMP" ]]; then
		echo "Error: database dump is empty after sanitization." >&2
		exit 1
	fi
	mv "$TMP_DUMP" "$LOCAL_DUMP"
	TMP_DUMP=""
	echo "[cache] Dump guardado: $LOCAL_DUMP_REL"
fi

mkdir -p "$UPLOADS_DIR"
echo "Syncing wp-content/uploads from production server..."
if ! rsync -avz --progress -e "ssh -p $port" "$user@$ip:$public_dir/wp-content/uploads/" "$UPLOADS_DIR/"; then
	echo "Error syncing wp-content/uploads from production server." >&2
	exit 1
fi

find "$CACHE_DIR" -maxdepth 1 -type f \( -name "${domain}-*.sql" -o -name "uploads-*.done" \) -mtime +"$CACHE_RETENTION_DAYS" -delete

cd "$PROJECT_ROOT"
echo "Importing database dump into local environment..."
lando db-import "$LOCAL_DUMP_REL"
lando wp search-replace 'lucasbonomo.com' 'lucasbonomo.lndo.site' --skip-columns=guid