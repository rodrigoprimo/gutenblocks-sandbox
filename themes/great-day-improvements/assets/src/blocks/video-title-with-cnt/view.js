/**
* File media-with-text.js
* 
*/
(function ($) {
    "use strict";

    $(document).ready(function () {

        if (jQuery('.video-title-with-cnt__inner').length) {
            const playButton = $('.video-title-with-cnt__video-play-btn');
            const videoElement = $('#videoElement');
            const iframeElement = $('#videoIframe');

            var vimeoPlayer;

            function isVimeo(url) {
                if (jQuery('#videoIframe').length) {
                    return url.indexOf('vimeo.com') !== -1;
                }
                return false;
            }

            // Load Vimeo Player API
            var vimeoScriptTag = document.createElement('script');
            vimeoScriptTag.src = "https://player.vimeo.com/api/player.js";
            var firstScriptTag = document.getElementsByTagName('script')[0];
            firstScriptTag.parentNode.insertBefore(vimeoScriptTag, firstScriptTag);


            // Create Vimeo player after API code downloads
            if (isVimeo(iframeElement.attr('src'))) {
                var vimeoScriptCheck = setInterval(function () {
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
                } else if (iframeElement.length) {
                    if (vimeoPlayer) {
                        vimeoPlayer.play();
                    }
                }
                playButton.hide();
            }

            playButton.on('click', function () {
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
        }
    });

})(jQuery);