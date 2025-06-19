/**
 * Retrieves the translation of text.
 *
 * @see https://developer.wordpress.org/block-editor/packages/packages-i18n/
 */
import { __ } from '@wordpress/i18n';

/**
 * React hook that is used to mark the block wrapper element.
 *
 * @see https://developer.wordpress.org/block-editor/packages/packages-block-editor/
 */
import { InspectorControls, PanelColorSettings, MediaUpload, MediaUploadCheck, RichText, useBlockProps } from '@wordpress/block-editor';

/**
 * React hook that is used to mark the components element.
 *
 * @see https://developer.wordpress.org/block-editor/reference-guides/components/
 */
import { PanelBody, Button, Tooltip, ToggleControl, TextControl } from '@wordpress/components';

import { Fragment, useState, useRef, useEffect } from '@wordpress/element';

import icPlay from '../../images/ic-play.svg';

import clsx from 'clsx';

import './editor.scss';

/**
 * The edit function describes the structure of your block in the context of the
 * editor. This represents what the editor will render when the block is used.
 *
 * @param root0
 * @param root0.attributes
 * @param root0.attributes.heading
 * @param root0.setAttributes
 * @see https://developer.wordpress.org/block-editor/developers/block-api/block-edit-save/#edit
 * @return {WPElement} Element to render.
 */
export default function Edit({ attributes, setAttributes, className }) {
	const {
		isSubHeadingVisible,
		isVideoEnabled,
		subHeading,
		description,
		backgroundColor,
		thumbnailID,
		thumbnailURL,
		mediaMime,
		mediaType,
		mediaID,
		mediaURL,
		mediaAlt,
		mediaWidth,
		mediaHeight,
		videoEmbedURL,
		headingColor,
		descriptionColor
	} = attributes;

	const [isPlaying, setIsPlaying] = useState(false);
    
	const iframeId = `video-player-iframe-${Math.random().toString(36).substr(2, 9)}`;

	const videoRef = useRef(null);

	const playerRef = useRef(null);
    const iframeRef = useRef(null);

	const classes = clsx(
		className,
		'media-with-text',
	);

	const innerClasses = clsx(
		'media-with-text__inner',
	);

	const isValidEmbedURL = (url) => {
		if ( url === '' ) {
			return false;
		}
		
		if ( url && !url.includes('https://') ) {
			return false;
		}
		return true;
	}

	// Determine if the video is from YouTube or Vimeo
    const isYouTube = videoEmbedURL && isValidEmbedURL(videoEmbedURL) && ( videoEmbedURL.includes('youtube.com') || videoEmbedURL.includes('youtu.be') );
    const isVimeo = videoEmbedURL && isValidEmbedURL(videoEmbedURL) && videoEmbedURL.includes('vimeo.com');

	useEffect(() => {
        if (isYouTube) {
            loadYouTubeAPI();
        } else if (isVimeo) {
            loadVimeoAPI();
        }
    }, [videoEmbedURL]);

	// Load the YouTube Iframe API
    const loadYouTubeAPI = () => {
        if (!window.YT) {
            const tag = document.createElement('script');
            tag.src = 'https://www.youtube.com/iframe_api';
            const firstScriptTag = document.getElementsByTagName('script')[0];
            firstScriptTag.parentNode.insertBefore(tag, firstScriptTag);

            window.onYouTubeIframeAPIReady = () => {
                initializeYouTubePlayer();
            };
        } else {
            initializeYouTubePlayer();
        }
    };

	const initializeYouTubePlayer = () => {
        playerRef.current = new window.YT.Player(iframeRef.current, {
            events: {
                onStateChange: onYouTubePlayerStateChange,
            },
        });
    };

	const onYouTubePlayerStateChange = (event) => {
        if (event.data === YT.PlayerState.PLAYING) {
            setIsPlaying(true);
        } else if (event.data === YT.PlayerState.PAUSED || event.data === YT.PlayerState.ENDED) {
            setIsPlaying(false);
        }
    };

	const loadVimeoAPI = () => {
        const script = document.createElement('script');
        script.src = 'https://player.vimeo.com/api/player.js';
        script.onload = () => {
            playerRef.current = new Vimeo.Player(iframeId);
            playerRef.current.on('play', () => setIsPlaying(true));
            playerRef.current.on('pause', () => setIsPlaying(false));
            playerRef.current.on('ended', () => setIsPlaying(false));
        };
        document.body.appendChild(script);
    };

    const handlePlayClick = () => {
        if (playerRef.current) {
            if (isYouTube) {
                playerRef.current.playVideo();
            } else if (isVimeo) {
                playerRef.current.play();
            }
        }
    };

    const handlePlay = () => {
        videoRef.current.play();
        setIsPlaying(true);
    };

    const handlePause = () => {
        videoRef.current.pause();
        setIsPlaying(false);
    };

	const convertToYouTubeEmbedUrl = (url) => {
		try {
			const urlObj = new URL(url);
			if (urlObj.hostname === 'www.youtube.com' || urlObj.hostname === 'youtu.be') {
				let videoId = '';
				
				if (urlObj.hostname === 'www.youtube.com' && urlObj.pathname.startsWith('/embed/')) {
					return url; // return original if it is embed url
				}
				
				if (urlObj.hostname === 'www.youtube.com' && urlObj.pathname === '/watch') {
					videoId = urlObj.searchParams.get('v');
				} else if (urlObj.hostname === 'youtu.be') {
					videoId = urlObj.pathname.substring(1);
				}
				
				if (videoId) {
					return `https://www.youtube.com/embed/${videoId}`;
				}
			}
			return null; // or throw an error if the URL is not valid
		} catch (error) {
			console.error('Invalid URL:', error);
			return null;
		}
	};

	const convertToVimeoEmbedUrl = (url) => {
		try {
			const urlObj = new URL(url);
			let videoId = '';
			if (urlObj.hostname === 'player.vimeo.com' && urlObj.pathname.startsWith('/video/')) {
				return url; // return original if it is embed url
			}

			if (urlObj.hostname === 'vimeo.com') {
				videoId = urlObj.pathname.substring(1);
			}

			if (videoId) {
				return `https://player.vimeo.com/video/${videoId}`;
			}

			return null; // Return null if the URL is not a valid Vimeo URL
		} catch (error) {
			console.error('Invalid URL:', error);
			return null;
		}
	};

	const wrapperStyle = {}
	//backgroundColor && ( wrapperStyle.backgroundColor = backgroundColor );

	const contentBgStyle = {}
	backgroundColor && ( contentBgStyle.backgroundColor = backgroundColor );

	const headingColorStyle = {}
	headingColor && ( headingColorStyle.color = headingColor );

	const descColorStyle = {}
	descriptionColor && ( descColorStyle.color = descriptionColor );

	const ALLOWED_MEDIA_TYPES = [ 'image', 'video' ];

	const showThumbnailSetting = ( '' !== mediaURL && 'video' === mediaType && ! isVideoEnabled ) ? true : false;

	const blockProps = useBlockProps( {
		className: classes,
		style: wrapperStyle
	} );

	return (
		<Fragment>
			<InspectorControls>
				<div className="great-day-improvements-block-sidebar">
					<PanelBody title={__('Settings', 'great-day-improvements')} initialOpen={true}>
						<ToggleControl
							label={__("Show Sub Heading", "great-day-improvements")}
							checked={isSubHeadingVisible}
							onChange={(value) =>
								setAttributes({
									isSubHeadingVisible: value,
								})
							}
						/>
						<ToggleControl
							label={__("Enable Embed URL", "great-day-improvements")}
							checked={isVideoEnabled}
							onChange={(value) =>
								setAttributes({
									isVideoEnabled: value,
								})
							}
						/>
					</PanelBody>
					{ showThumbnailSetting && (
						<PanelBody title={__('Video Settings', 'great-day-improvements')} initialOpen={true}>
							<div className="setting-row">
								<label>{__( 'Video Poster', 'great-day-improvements' )}</label>
								<span class="great-day-improvements-control__help mtb10">{__( 'Recommended Image Size (1025X617)', 'great-day-improvements' )}</span>
								{ '' !== thumbnailURL ? (
									<Fragment>
										<div className="image-preview">
											<img src={thumbnailURL} />
										</div>
										<MediaUploadCheck>
											<MediaUpload
												onSelect={(item) => {
													setAttributes({ thumbnailID: item.id, thumbnailURL: item.url });
												}}
												allowedTypes={['image']}
												value={thumbnailID}
												render={({open}) => {
													return (
														<Button
                                                            onClick={open}
                                                            className="button"
                                                        >
                                                            {__('Replace Image', 'great-day-improvements')}
                                                        </Button>
													);
												}}
											/>
											<Button
												className="is-link is-destructive"
												onClick={() => {
													setAttributes({ thumbnailID: "", thumbnailURL: "" });
												}}
											>
												{__('Remove Image', 'great-day-improvements')}
											</Button>
										</MediaUploadCheck>
									</Fragment>
								) : (
									<MediaUploadCheck>
										<MediaUpload
											onSelect={(item) => {
												setAttributes({
													thumbnailID: item.id,
													thumbnailURL: item.url,
												});
											}}
											allowedTypes={['image']}
											value={thumbnailURL}
											render={({open}) => {
												return (
													<Button
														onClick={open}
														className="button is-secondary"
													>
														{__('Select Image', 'great-day-improvements')}
													</Button>
												);
											}}
										/>
									</MediaUploadCheck>
								) }
							</div>
						</PanelBody>
					) }
				</div>
			</InspectorControls>
			<InspectorControls group='styles'>
				<div className="great-day-improvements-block-sidebar">
					<PanelColorSettings 
						title={__('Reset Colors', 'great-day-improvements')}
						colorSettings={[
							{
								label: __('Background Color', 'great-day-improvements'),
								value: backgroundColor,
								onChange: (value) => {
									setAttributes({ backgroundColor: value });
								}
							},
							{
								label: __('Heading Color', 'great-day-improvements'),
								value: headingColor,
								onChange: (value) => {
									setAttributes({ headingColor: value });
								}
							},
							{
								label: __('Description Color', 'great-day-improvements'),
								value: descriptionColor,
								onChange: (value) => {
									setAttributes({ descriptionColor: value });
								}
							}
						]}
					/>
				</div>
			</InspectorControls>
			<div {...blockProps}>
				<div className="container">
					<div className={innerClasses}>
						<div className="media-with-text__media">
							{ isVideoEnabled ? (
								<div className="media-with-text__video">
									<div className="media-with-text__video-field">
										<TextControl
											label={__('Youtube/Vimeo Embed URL', 'great-day-improvements')}
											value={videoEmbedURL}
											onChange={(value) => {
												let url = value;
												if (value !== '') {
													if ( isValidEmbedURL(value) ) {
														if ( value.includes('youtube.com') || value.includes('youtu.be') ) {
															url = convertToYouTubeEmbedUrl(value);
														} else if (value.includes('vimeo.com')) {
															url = convertToVimeoEmbedUrl(value);
														}
													}
												}
												setAttributes({
													videoEmbedURL: url,
												})
											}
											}
											help={
												'' === videoEmbedURL ? __('Enter the YouTube or Vimeo embed URLs as shown in the example below.', 'great-day-improvements') :
												!isValidEmbedURL(videoEmbedURL) ? __('Incorrect URL.', 'great-day-improvements') : ''
											}
										/>
										{ !isValidEmbedURL(videoEmbedURL) && (
											<span className='great-day-improvements-control__help'>https://www.youtube.com/watch?v=#video-id <br/> OR <br/> https://vimeo.com/#video-id</span>
										) }
									</div>
									{ '' !== videoEmbedURL && isValidEmbedURL(videoEmbedURL) && (
										<div className="media-with-text__video-iframe">
											<iframe
												ref={iframeRef}
												id={iframeId}
												width="560"
												height="315"
												src={videoEmbedURL + '?enablejsapi=1'}
												allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
												allowFullScreen
											></iframe>
											{(!isPlaying && isVimeo && ! isYouTube) && (
												<img
													src={icPlay}
													className="media-with-text__video-play-btn"
													alt={__('Play Button', 'great-day-improvements')}
													onClick={handlePlayClick}
												/>
											)}
										</div>
									) }
								</div>
							) : (
								<div className="media-with-text__image">
									{ '' !== mediaURL ? (
										<div className="image-preview image-controle-visible-hover">
											<div className="image-controls icon-top-right-fixed small-icons">
												<MediaUploadCheck>
													<MediaUpload
														onSelect={(item) => {
															setAttributes({
																mediaID: item.id,
																mediaURL: item.url,
																mediaAlt: item.alt || item.title,
																mediaWidth: item.width,
																mediaHeight: item.height,
																mediaMime: item.mime,
																mediaType: item.type,
															});
														}}
														allowedTypes={ALLOWED_MEDIA_TYPES}
														value={mediaID}
														render={({open}) => {
															return (
																<Tooltip
																	text={__(
																		"Replace Media - Recommended Size (1025X617)",
																		"great-day-improvements"
																	)}
																>
																	<i
																		className="dashicons dashicons-edit edit-image"
																		onClick={open}
																	></i>
																</Tooltip>
															);
														}}
													/>
												</MediaUploadCheck>
												<Tooltip
													text={__("Remove Media", "great-day-improvements")}
												>
													<i
														className="dashicons dashicons-no-alt remove-image"
														onClick={() => {
															setAttributes({
																mediaID: "",
																mediaURL: "",
																mediaAlt: "",
																mediaWidth: "",
																mediaHeight: "",
																mediaMime: "",
																mediaType: "",
															});
														}}
													></i>
												</Tooltip>
											</div>
											{ 'image' === mediaType && (
												<img className="media-with-text__img" width={mediaWidth} height={mediaHeight} src={mediaURL} alt={mediaAlt} />
											) }
											{ 'video' === mediaType && (
												<div className='media-with-text__video'>
													<video
														controls={isPlaying}
														poster={thumbnailURL}
														ref={videoRef} 
														onPause={handlePause} 
														onPlay={() => setIsPlaying(true)}
													>
														<source src={mediaURL} type={mediaMime}  />
													</video>
													{!isPlaying && (
														<img 
															src={icPlay} 
															className='media-with-text__video-play-btn' 
															alt={__('Play Button', 'great-day-improvements')} 
															onClick={handlePlay} 
														/>
													)}
												</div>
											) }
										</div>
									) : (
										<div className="media-with-text__image-upload">
											<MediaUploadCheck>
												<MediaUpload
													onSelect={(item) => {
														setAttributes({
															mediaID: item.id,
															mediaURL: item.url,
															mediaAlt: item.alt || item.title,
															mediaWidth: item.width,
															mediaHeight: item.height,
															mediaMime: item.mime,
															mediaType: item.type,
														});
													}}
													allowedTypes={ALLOWED_MEDIA_TYPES}
													value={mediaURL}
													render={({open}) => {
														return (
															<Button
																onClick={open}
																className="button is-secondary"
															>
																{__('Select Video / Image', 'great-day-improvements')}
															</Button>
														);
													}}
												/>
												<span class="great-day-improvements-control__help mt10">{__( 'Recommended Image Size (1025X617)', 'great-day-improvements' )}</span>
											</MediaUploadCheck>
										</div>
									) }
								</div>
							) }
						</div>
						<div className="media-with-text__content" style={contentBgStyle}>
							{ isSubHeadingVisible && (
								<RichText
									value={subHeading}
									tagName="h2"
									placeholder={__("Enter Heading", "great-day-improvements")}
									onChange={(title) => setAttributes({subHeading : title})}
									className="media-with-text__subheading"
									style={headingColorStyle}
								/>
							) }
							<RichText
								value={description}
								tagName="p"
								placeholder={__("Enter Description", "great-day-improvements")}
								onChange={(text) =>
									setAttributes({description : text})
								}
								className="media-with-text__description"
								style={descColorStyle}
							/>
							
						</div>
					</div>
				</div>
			</div>
		</Fragment>
	);
}