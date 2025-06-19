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
import { PanelBody, Button, Tooltip, ToggleControl, TextControl, BaseControl } from '@wordpress/components';

import { Fragment, useState, useRef, useEffect } from '@wordpress/element';

import icPlay from '../../images/play-white-icon.svg';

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
		heading,
		description,
		showHeading,
		showDescription,
		videos,
		bgColor,
		headingColor,
		descColor,
		videoEmbedURL,
		videoBoxbgColor,
		videoTitleColor,
		guideCardbgColor,
		guideTitleColor,
		guideTitleBorderColor,
		htmlAnchor

	} = attributes;

	const classes = clsx(
		className,
		'gdi-guides-with-title-media',
		bgColor && 'has_bg_color'
	);

	const [isPlaying, setIsPlaying] = useState(false);
    
	const iframeId = `video-player-iframe-${Math.random().toString(36).substr(2, 9)}`;

	const videoRef = useRef(null);

	const playerRef = useRef(null);
    const iframeRef = useRef(null);

	const [currentSlide, setCurrentSlide] = useState(0);

	const wrapperStyle = {}
	bgColor && ( wrapperStyle.backgroundColor = bgColor );

	// const contentBgStyle = {}
	// backgroundColor && ( contentBgStyle.backgroundColor = backgroundColor );

	const headingColorStyle = {}
	headingColor && ( headingColorStyle.color = headingColor );

	const descColorStyle = {}
	descColor && ( descColorStyle.color = descColor );

	const videoColorStyle = {}
	videoTitleColor && ( videoColorStyle.color = videoTitleColor );

	const videoBoxStyle = {}
	videoBoxbgColor && ( videoBoxStyle.backgroundColor = videoBoxbgColor );

	const guideCardStyle = {}
	guideCardbgColor && ( guideCardStyle.backgroundColor = guideCardbgColor );

	const guideCardTitleStyle = {}
	if ( guideTitleColor || guideTitleBorderColor ) {
		if (guideTitleColor) {
			guideCardTitleStyle.color = guideTitleColor;
		}
		if (guideTitleBorderColor) {
			guideCardTitleStyle.borderColor = guideTitleBorderColor;
		}
	}


	const ALLOWED_MEDIA_TYPES = [ 'image', 'video' ];

	//const showThumbnailSetting = ( '' !== mediaURL && 'video' === mediaType && ! isVideoEnabled ) ? true : false;

	const blockProps = useBlockProps( {
		className: classes,
		style: wrapperStyle
	} );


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
	const initVideo = () => {
		setAttributes({
            videos: [
                ...videos,
                {
					videoEmbedURL: '',
					mediaID: '',
					mediaURL: '',
					mediaAlt: '',
					mediaType: 'video',// Or 'video', based on default type
					videoTitle : '',
					mediaMime: '',
					guideTitle: '',		
				}
            ]
        });
    }

    const addNewVideo = () => {
		setAttributes({
		  videos: [
			...videos, 
			{
			  videoEmbedURL: '',
			  mediaID: '',
			  mediaURL: '',
			  mediaAlt: '',
			  mediaType: 'video', // Or 'video', based on default type
			  videoTitle: '',
			  mediaMime: '',
			  guideTitle: ''
			}
		  ]
	});
}
    const moveVideo = (oldIndex, newIndex) => {

        let arrayCopy = [...videos]

        arrayCopy[oldIndex] = videos[newIndex]
        arrayCopy[newIndex] = videos[oldIndex]

        setAttributes({
            videos: arrayCopy
        })
    }

    useEffect(() => {
        if (0 === videos.length) {
            initVideo();
        }
    }, []);

	return (
		<Fragment>
			<InspectorControls>
				<div className="great-day-improvements-block-sidebar">
					
					<PanelBody title={__('Hide/Show Settings', 'great-day-improvements')} initialOpen={false}>
						<ToggleControl
							label={__("Show Heading", "great-day-improvements")}
							checked={showHeading}
							onChange={(value) =>
								setAttributes({
									showHeading: value,
								})
							}
						/>
						<ToggleControl
							label={__("Show Description", "great-day-improvements")}
							checked={showDescription}
							onChange={(value) =>
								setAttributes({
									showDescription: value,
								})
							}
						/>
					
					</PanelBody>
					<PanelBody
						title={__("Anchor Settings", "great-day-improvements")}
						initialOpen={false}
					>
						<TextControl
						label={__("HTML anchor", "great-day-improvements")}
						type="string"
						value={htmlAnchor}
						onChange={(value) => setAttributes({ htmlAnchor: value })}
						/>
						<p
						className="components-base-control__help"
						style={{ fontStyle: "normal" }}
						>
						{__(
							"Enter a word or two — without spaces — to make a unique web address just for this block, called an “anchor”. Then, you’ll be able to link directly to this section of your page. ",
							"great-day-improvements"
						)}
						<a
							href="https://wordpress.org/documentation/article/page-jumps/"
							target="_blank"
							rel="noopener noreferrer"
						>
							{__("Learn more about anchors", "great-day-improvements")}
						</a>
						</p>
					</PanelBody>
					{ videos.length > 0 && videos.map((item, index) => {
						if ( currentSlide !== index ) {
							return false;
						}
						return (
							<PanelBody key={`panel-${index}`} title={__('Video ', 'great-day-improvements') + (index + 1)}>
									<ToggleControl
										label={__("Enable Embed URL", "great-day-improvements")}
										checked={item.isVideoEnabled || false}
										onChange={(value) => {
											const updatedVideos = [...videos];
											updatedVideos[index].isVideoEnabled = value; // Update the video state
											setAttributes({ videos: updatedVideos });
										  }}
									/>
							</PanelBody>
						);
					} ) }
				</div>
			</InspectorControls>
			<InspectorControls group='styles'>
				<div className="great-day-improvements-block-sidebar">
					<PanelColorSettings 
						title={__('Reset Colors', 'great-day-improvements')}
						colorSettings={[
							{
								label: __('Background Color', 'great-day-improvements'),
								value: bgColor,
								onChange: (value) => {
									setAttributes({ bgColor: value });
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
								value: descColor,
								onChange: (value) => {
									setAttributes({ descColor: value });
								}
							},
							{
								label: __('Guide Card Background Color', 'great-day-improvements'),
								value: guideCardbgColor,
								onChange: (value) => {
									setAttributes({ guideCardbgColor: value });
								}
							},
							{
								label: __('Guide Card Title Color', 'great-day-improvements'),
								value: guideTitleColor,
								onChange: (value) => {
									setAttributes({ guideTitleColor: value });
								}
							},
							{
								label: __('Guide Title Border Color', 'great-day-improvements'),
								value: guideTitleBorderColor,
								onChange: (value) => {
									setAttributes({ guideTitleBorderColor: value });
								}
							},
							{
								label: __('Video Title  Background Color', 'great-day-improvements'),
								value: videoBoxbgColor,
								onChange: (value) => {
									setAttributes({ videoBoxbgColor: value });
								}
							},
							{
								label: __('Video Title Color', 'great-day-improvements'),
								value: videoTitleColor,
								onChange: (value) => {
									setAttributes({ videoTitleColor: value });
								}
							}
						]}
					/>
				</div>
			</InspectorControls>
			<div {...blockProps}>
				<div className="container">
					<div className='gdi-guides-with-title-media-inner'>
						<div className="title-desc">
							{showHeading && (
								<RichText
									value={heading}
									tagName="h2"
									placeholder={__("Enter Heading", "great-day-improvements")}
									onChange={(title) => setAttributes({heading : title})}
									className="gdi-guides-with-title-media__heading"
									style={headingColorStyle}
								/>
							)}
							{showDescription && (
								<RichText
									value={description}
									tagName="p"
									placeholder={__("This is just placeholder text. Don’t be alarmed, this is just here to fill up space since This is just placeholder text. Don’t be alarmed, this is just here to fill up space since. This is just placeholder text", "great-day-improvements")}
									onChange={(text) =>
										setAttributes({description : text})
									}
									className="gdi-guides-with-title-media__description"
									style={descColorStyle}
								/>
							)}
						</div>
						
						<div className='gdi-guides-rows'>
							{videos.map((data, index) => {
								return (
									<div className='gdi-guide-row image-preview image-controle-visible-hover' key={index} style={guideCardStyle} onClick={() => setCurrentSlide(index)}>
											<div className="image-controls small-icons icon-top-right-fixed">
												<div className="move-item">
													{0 < index && (
													<Tooltip text={__('Move Up', 'great-day-improvements')}>
														<i
														className="dashicons dashicons-arrow-up-alt2 move-up"
														aria-hidden="true"
														onClick={() => moveVideo(index, index - 1)}
														></i>
													</Tooltip>
													)}
													{index + 1 < videos.length && (
													<Tooltip text={__('Move Down', 'great-day-improvements')}>
														<i
														className="dashicons dashicons-arrow-down-alt2 move-down"
														onClick={() => moveVideo(index, index + 1)}
														></i>
													</Tooltip>
													)}
												</div>
												{1 < videos.length && (
													<Tooltip text={__('Remove Item', 'great-day-improvements')}>
													<i className="remove-item dashicons dashicons-no-alt"
														onClick={() => {
														let toDelete = confirm(__('Are you sure you want to delete this item?', 'great-day-improvements'));
														if (true === toDelete) {
															let arrayCopy = [...videos];
															arrayCopy.splice(index, 1);
															setAttributes({ videos: arrayCopy });
														}
														}}
													></i>
													</Tooltip>
												)}
											</div>
											<div className="title-wrap" style={guideCardStyle}>
													<RichText
													tagName="h3"
													value={data.guideTitle}  // Use the specific video title
													onChange={(newTitle) => {
														const newVideos = [...videos];
														newVideos[index].guideTitle = newTitle;  // Update video title
														setAttributes({ videos: newVideos });
													}}
													placeholder={__('Enter Guide Title..', 'great-day-improvements')}
													className="video-title-text"
													style={guideCardTitleStyle}
													/>
											</div>
										
											{data.isVideoEnabled ? (
												<div className="img-wrap">
													<div className="gdi-guide-row__video-field">
														<TextControl
														label={__('Youtube/Vimeo Embed URL', 'great-day-improvements')}
														value={data.videoEmbedURL}  // Use data.videoEmbedURL for the specific video
														onChange={(value) => {
															let url = value;
															if (value !== '') {
															if (isValidEmbedURL(value)) {
																if (value.includes('youtube.com') || value.includes('youtu.be')) {
																url = convertToYouTubeEmbedUrl(value);
																} else if (value.includes('vimeo.com')) {
																url = convertToVimeoEmbedUrl(value);
																}
															}
															}
															// Update only the video at the current index
															const newVideos = [...videos];
															newVideos[index].videoEmbedURL = url;
															setAttributes({ videos: newVideos });
														}}
														help={
															'' === data.videoEmbedURL ? __('Enter the YouTube or Vimeo embed URLs as shown in the example below.', 'great-day-improvements') :
															!isValidEmbedURL(data.videoEmbedURL) ? __('Incorrect URL.', 'great-day-improvements') : ''
														}
														/>
														{ !isValidEmbedURL(data.videoEmbedURL) && (
														<span className='great-day-improvements-control__help'>
															https://www.youtube.com/watch?v=#video-id <br/> OR <br/> https://vimeo.com/#video-id
														</span>
														)}
													</div>
													{ '' !== data.videoEmbedURL && isValidEmbedURL(data.videoEmbedURL) && (
														<div className="gdi-guide-row__video-iframe">
														<iframe
															ref={iframeRef}
															id={iframeId}
															width="500"
															height="315"
															src={data.videoEmbedURL + '?enablejsapi=1'}
															allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
															allowFullScreen
														></iframe>
														{(!isPlaying && isVimeo && !isYouTube) && (
															<div class="play-icon-btn" style={videoBoxStyle}>
																<a href="#">
																	<img
																	src={icPlay}
																	className="gdi-guide-row__video-play-btn"
																	alt={__('Play Button', 'great-day-improvements')}
																	onClick={handlePlayClick}
																	/>
																	<RichText
																	tagName="p"
																	value={data.videoTitle}  // Use the specific video title
																	onChange={(newTitle) => {
																		const newVideos = [...videos];
																		newVideos[index].videoTitle = newTitle;  // Update video title
																		setAttributes({ videos: newVideos });
																	}}
																	placeholder={__('Enter Video Title..', 'great-day-improvements')}
																	className="video-title-text"
																	style={videoColorStyle}
																	/>
																</a>
															</div>
															
														)}
														</div>
													)}

										
										
												</div>
											) : (
												<div className="img-wrap">
												{ '' !== data.mediaURL ? (
													<div className="image-preview image-controle-visible-hover">
													<div className="image-controls icon-center-fixed">
														<MediaUploadCheck>
														<MediaUpload
															onSelect={(item) => {
															const newVideos = [...videos];
															newVideos[index] = {
																...newVideos[index],
																mediaID: item.id,
																mediaURL: item.url,
																mediaAlt: item.alt || item.title,
																mediaWidth: item.width,
																mediaHeight: item.height,
																mediaMime: item.mime,
																mediaType: item.type,
															};
															setAttributes({ videos: newVideos });
															}}
															allowedTypes={ALLOWED_MEDIA_TYPES}
															value={data.mediaID}
															render={({open}) => {
															return (
																<Tooltip
																text={__("Replace Media - Recommended Size (500x300)", "great-day-improvements")}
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
														
													</div>
													{ 'image' === data.mediaType && (
														<div style={guideCardStyle}>
															<img className="gdi-guide-row__img" width={data.mediaWidth} height={data.mediaHeight} src={data.mediaURL} alt={data.mediaAlt} />
															<div class="play-icon-btn" style={videoBoxStyle}>
																<a href="#">
																	<img
																	src={icPlay}
																	className="gdi-guide-row__video-play-btn"
																	alt={__('Play Button', 'great-day-improvements')}
																	onClick={handlePlay}
																	/>
																	<RichText
																	tagName="p"
																	value={data.videoTitle}  // Use the specific video title
																	onChange={(newTitle) => {
																		const newVideos = [...videos];
																		newVideos[index].videoTitle = newTitle;  // Update video title
																		setAttributes({ videos: newVideos });
																	}}
																	placeholder={__('Enter Video Title..', 'great-day-improvements')}
																	className="video-title-text"
																	style={videoColorStyle}
																	/>
																</a>
															</div>
														</div>
														
														
													)}
													{ 'video' === data.mediaType && (
														<div className='gdi-guide-row__video' style={guideCardStyle}>
														<video
															controls={isPlaying}
															poster={data.thumbnailURL}
															ref={videoRef}
															onPause={handlePause}
															onPlay={() => setIsPlaying(true)}
														>
															<source src={data.mediaURL} type={data.mediaMime} />
														</video>
														{!isPlaying && (
															<div class="play-icon-btn" style={videoBoxStyle}>
																<a href="#">
																	<img
																	src={icPlay}
																	className="gdi-guide-row__video-play-btn"
																	alt={__('Play Button', 'great-day-improvements')}
																	onClick={handlePlay}
																	/>
																	<RichText
																	tagName="p"
																	value={data.videoTitle}  // Use the specific video title
																	onChange={(newTitle) => {
																		const newVideos = [...videos];
																		newVideos[index].videoTitle = newTitle;  // Update video title
																		setAttributes({ videos: newVideos });
																	}}
																	placeholder={__('Enter Video Title..', 'great-day-improvements')}
																	className="video-title-text"
																	style={videoColorStyle}
																	/>
																</a>
															</div>
														)}
													
														</div>
													)}
													</div>
												) : (
													<div className="gdi-guide-row__image-upload">
													<MediaUploadCheck>
														<MediaUpload
														onSelect={(item) => {
															const newVideos = [...videos];
															newVideos[index] = {
															...newVideos[index],
															mediaID: item.id,
															mediaURL: item.url,
															mediaAlt: item.alt || item.title,
															mediaWidth: item.width,
															mediaHeight: item.height,
															mediaMime: item.mime,
															mediaType: item.type,
															};
															setAttributes({ videos: newVideos });
														}}
														allowedTypes={ALLOWED_MEDIA_TYPES}
														value={data.mediaURL}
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
														<span className="great-day-improvements-control__help mt10">{__( 'Recommended Image Size (500x300)', 'great-day-improvements' )}</span>
													</MediaUploadCheck>
													</div>
												)}
												</div>
											)}

									</div>
								);
								})}

								<div className="add-item-wrap small-icon">
									<Tooltip text={__('Add New Video/Image', 'great-day-improvements')}>
									<i
										className="add-new-item dashicons dashicons-plus"
										aria-hidden="true"
										onClick={() => {
										addNewVideo();
										}}
									></i>
									</Tooltip>
								</div>
							
						</div>
					</div>
				</div>
			</div>
		</Fragment>
	);
}