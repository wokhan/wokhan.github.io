// Album with a track list and store links.
// Options: data-albumid, data-storeids ("deezer=123;spotify=456")
const stores = {
    deezer: "https://www.deezer.com/album/",
    emusic: "https://www.emusic.com/album/-/-/",
    spotify: "https://play.spotify.com/album/",
    itunes: "https://itunes.apple.com/fr/album/",
    amazon: "https://www.amazon.fr/dp/",
    qobuz: "https://www.qobuz.com/fr-fr/album/dummy/"
};
let player = null;

function play(albumid, trackid) {
    if (!player) {
        player = document.createElement("audio");
        player.id = "audioPlayer";
        player.controls = true;
        document.body.appendChild(player);
    }
    player.src = "https://player.zimbalam.com/fulls/" + albumid + "-" + trackid + ".mp3";
    player.play().catch(function (error) { console.warn(error.message); });
}

function addStoreLinks(album) {
    if (!album.dataset.storeids) {
        return;
    }
    const list = document.createElement("div");
    list.className = "albumstores";
    for (const entry of album.dataset.storeids.split(";")) {
        const [store, id] = entry.split("=");
        if (!stores[store]) {
            continue;
        }
        const link = document.createElement("a");
        link.className = store;
        link.target = "_blank";
        link.href = stores[store] + id;
        link.title = store;
        list.appendChild(link);
    }
    album.appendChild(list);
}

export default {
    styles: true,
    mount(album) {
        album.classList.add("album");
        addStoreLinks(album);
        album.querySelectorAll("ul > li").forEach(function (track, index) {
            track.tabIndex = 0;
            const start = function () { play(album.dataset.albumid, index + 1); };
            track.addEventListener("click", start);
            track.addEventListener("keydown", function (e) {
                if (e.key === "Enter") {
                    start();
                }
            });
        });
    },
    unmount() {
        if (player) {
            player.pause();
            player.remove();
            player = null;
        }
    }
};
