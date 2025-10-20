onload = () => {
    const c = setTimeout(() => {
        document.body.classList.remove("not-loaded");
        clearTimeout(c);

        const audio = document.getElementById('bg-music');
        if (audio) {
            audio.muted = false;
            audio.play();
        }

    }, 1000);
};