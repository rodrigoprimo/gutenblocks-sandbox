/**
* File service-video-cnt.js
* 
*/
(function ($) {
    "use strict";

    $(document).ready(function () {

        if (jQuery('.gdi-services-two-columns__video').length) {
            const videoContainers = jQuery('.gdi-services-two-columns__video');
        
            videoContainers.each(function () {
                const container = jQuery(this);
                const playButton = container.find('.gdi-services-two-columns__video-play-btn');
                const videoElement = container.find('video');
                const iframeElement = container.find('iframe');
        
                let vimeoPlayer;
        
                function isVimeo(url) {
                    return url && url.indexOf('vimeo.com') !== -1;
                }
        
                // Load Vimeo Player API if needed
                if (iframeElement.length && isVimeo(iframeElement.attr('src'))) {
                    if (!window.Vimeo) {
                        const vimeoScriptTag = document.createElement('script');
                        vimeoScriptTag.src = "https://player.vimeo.com/api/player.js";
                        const firstScriptTag = document.getElementsByTagName('script')[0];
                        firstScriptTag.parentNode.insertBefore(vimeoScriptTag, firstScriptTag);
                    }
        
                    const vimeoScriptCheck = setInterval(function () {
                        if (typeof Vimeo !== 'undefined') {
                            clearInterval(vimeoScriptCheck);
                            vimeoPlayer = new Vimeo.Player(iframeElement[0]);
        
                            vimeoPlayer.on('pause', function () {
                                playButton.show();
                            });
                            vimeoPlayer.on('play', function () {
                                playButton.hide();
                            });
                        }
                    }, 100);
                }
        
                function playVideo() {
                    if (videoElement.length) {
                        videoElement[0].play();
                    } else if (iframeElement.length && vimeoPlayer) {
                        vimeoPlayer.play();
                    }
                    playButton.hide();
                }
        
                playButton.on('click', function (e) {
                    e.preventDefault()
                    playVideo();
                });
        
                if (videoElement.length) {
                    videoElement.on('pause', function () {
                        playButton.show();
                        videoElement.removeAttr('controls');
                    });
                    videoElement.on('play', function () {
                        playButton.hide();
                        videoElement.attr('controls', true);
                    });
                }
            });
        }
        
    });

})(jQuery);