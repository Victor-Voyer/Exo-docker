# démarrer sur un serveur nginx
FROM nginx:alpine

# supprimer les fichiers html existants dans le dossier html du serveur nginx
RUN rm -rf /usr/share/nginx/html/*

# copier mon projet dans le dossier cible
COPY . /usr/share/nginx/html

# exposer le port 80
EXPOSE 80
