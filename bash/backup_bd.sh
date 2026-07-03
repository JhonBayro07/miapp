#!/bin/bash

echo "Realizando backup de la base de datos bd_ventas..."

mkdir -p backups

sudo docker exec miapp_mariadb mariadb-dump -u root -p123 bd_ventas > backups/backup_bd_ventas.sql

echo "Backup realizado correctamente en la carpeta backups."