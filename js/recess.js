//Author:Leslie Brockman
//Date: 11-30-2026
//main still holds replay and functions with videos--

const theaterToggle = document.getElementById('animal-theater-toggle');
const theaterGallery = document.getElementById('animal-theater-gallery');

if (theaterToggle && theaterGallery) {
    const theaterVideos = theaterGallery.querySelectorAll('video');

    function setTheaterOpen(open) {
        theaterToggle.setAttribute('aria-expanded', String(open));
        if (!open && theaterGallery.contains(document.activeElement)) {
            theaterToggle.focus();
        }
        theaterGallery.inert = !open;
        if (!open) {
            theaterVideos.forEach(video => {
                if (!video.paused) video.pause();
            });
        }
    }

    theaterToggle.addEventListener('click', () => {
        setTheaterOpen(theaterGallery.inert);
    });

    theaterGallery.addEventListener('keydown', event => {
        if (event.key === 'Escape') setTheaterOpen(false);
    });

    theaterVideos.forEach(video => {
        const container = video.closest('.video-container');
        const playButton = container.querySelector('.initial-play-btn');
        const replayButton = container.querySelector('.replay-btn');

        video.addEventListener('play', () => {
            const customButtonHadFocus = [playButton, replayButton].includes(document.activeElement);
            container.classList.add('is-revealed');
            video.removeAttribute('tabindex');
            if (theaterGallery.inert) {
                video.pause();
            } else if (customButtonHadFocus) {
                video.focus();
            }
        }, { capture: true });

        function restoreCover(button) {
            const videoHadFocus = document.activeElement === video;
            container.classList.remove('is-revealed');
            video.tabIndex = -1;
            if (videoHadFocus && !theaterGallery.inert) button.focus();
        }

        video.addEventListener('ended', () => restoreCover(replayButton));
        video.addEventListener('error', () => restoreCover(playButton));
    });
}
