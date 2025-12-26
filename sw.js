self.addEventListener("install", event => {
    event.waitUntil(
        caches.open("baralho-cache").then(cache => {
            return cache.addAll([
                "./",
                "./index.html"
            ]);
        })
    );
});
