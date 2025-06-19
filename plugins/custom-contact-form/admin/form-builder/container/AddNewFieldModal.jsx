import React, {Component, Fragment} from 'react';
import PropTypes from 'prop-types';
import { Editor } from '@tinymce/tinymce-react';

class AddNewFieldModal extends Component {
    constructor(props) {
        super(props);
        this.state = {
            modal: false,
            LabelName: '',
            FieldName: '',
            wrapperClass: '',
            ButtonLabel1: '',
            fieldType: '',
            validationType: '',
            textFiledValue: '',
            require: false,
            multipleOption: false,
            OptionValues: [],
            OptionText: [],
            fieldValue: '',
            setMessage: '',
            consentText: '',
            consentLabel: '<strong>Check the box to accept our </strong><a href="../privacy">privacy agreement</a>',
            buttonType: '',
            errorMsg: false,
            uploadOptions: [{'pdf': true, 'doc': true, 'png': true, 'xlsx': true, 'pptx': true, 'jpg': true}],
            option: [
                {'label': 'Option1'},
                {'label': 'Option2'}
            ]
        };
    }

    handleChange = (event) => {
        this.setState({
            [event.target.name]: event.target.value
        });
    };
    onSelectField = (event) => {
        event.preventDefault();
        this.setState({fieldType: event.target.value});
    };
    onSelectButtonType = (event) => {
        event.preventDefault();
        this.setState({buttonType: event.target.value});
    };
    onSelectValidationType = (event) => {
        event.preventDefault();
        this.setState({validationType: event.target.value});
    };
    handleModalClose = (event) => {
        this.props.handleModelClose();
    };
    camelCase = (str) => {
        return str.replace(/(?:^\w|[A-Z]|\b\w)/g, function (word, index) {
            return 0 == index ? word.toLowerCase() : word.toUpperCase();
        }).replace(/\s+/g, '');
    };

    handleSaveNewField = (event) => {
        const {LabelName, FieldName, wrapperClass, fieldType, require, multipleOption, validationType, option, OptionValues, OptionText, ButtonLabel1, fieldValue, setMessage, consentLabel, consentText,  buttonType} = this.state;
        let ID = '';
        this.setState({errorMsg: false});
        if ('' !== LabelName && '' !== fieldType || ( 'Consent' === fieldType ) || ( 'Hidden' === fieldType && '' !== FieldName ) || 'Checkbox' === fieldType || 'Display Text' === fieldType || 'Google-Captcha' === fieldType ) {
            //ID = this.camelCase(`${LabelName}`);
            ID = FieldName;
            if ('Text Input' === fieldType) {
                if ( false === require || '' !== validationType) {
                    let newFieldObj = {
                            'control': fieldType,
                            'type': validationType,
                            'required': require,
                            'label': LabelName,
                            'id': ID,
                            'className': wrapperClass,
                            'name': ID
                    };
                    if( '' === validationType ) {
                        newFieldObj.type = 'text';
                    } else if( 'email' === validationType ) {
                        newFieldObj.wrap_style = this.state.wrapStyle;
                    }
                    this.props.handleAddField(newFieldObj);
                } else {
                    this.setState({errorMsg: true});
                }
            } else if ('Text Area' === fieldType) {
                let newFieldObj = {
                        'control': fieldType,
                        'required': require,
                        'label': LabelName,
                        'id': ID,
                        'className': wrapperClass,
                        'name': ID                        
                };
                this.props.handleAddField(newFieldObj);
            } else if ('Dropdown Select' === fieldType) {
                if (0 < OptionValues.length ) {
                    let enValue = [];
                    let optionValueErrorCount = 0;
                    0 < option.length && option.map((item, index) => {
                        if( '' === OptionValues[index] || index >= OptionValues.length || undefined === OptionValues[index]){
                            optionValueErrorCount++;
                        }else{
                            enValue.push({'value': OptionValues[index], 'text': OptionText[index]});
                        }
                    });
                    let newFieldObj = {
                            'control': fieldType,
                            'required': require,
                            'label': LabelName,
                            'id': ID,
                            'className': wrapperClass,
                            'name': ID,
                            'multiple': multipleOption,
                            'values': enValue
                    };
                    if( 0 === optionValueErrorCount ){
                        this.props.handleAddField(newFieldObj);
                    }else{
                        this.setState({errorMsg: true});
                    }
                } else {
                    this.setState({errorMsg: true});
                }

            } else if ('Radio' === fieldType) {
                if (0 < OptionValues.length) {
                    let enValue = [];
                    let optionValueErrorCount = 0;
                    0 < option.length && option.map((item, index) => {
                        if( '' === OptionValues[index] || index >= OptionValues.length || undefined === OptionValues[index]){
                            optionValueErrorCount++;
                        }
                        if( '' === OptionText[index] || index >= OptionText.length || undefined === OptionText[index]){
                            optionValueErrorCount++;
                        }
                        enValue.push({'value': OptionValues[index], 'text': OptionText[index]});
                    });
                    let newFieldObj = {
                            'control': fieldType,
                            'required': require,
                            'label': LabelName,
                            'id': ID,
                            'className': wrapperClass,
                            'name': ID,
                            'values': enValue
                    };
                    if( 0 === optionValueErrorCount ){
                        this.props.handleAddField(newFieldObj);
                    }else{
                        this.setState({errorMsg: true});
                    }
                } else {
                    this.setState({errorMsg: true});
                }
            } else if ('Checkbox' === fieldType ) {
                if (0 < OptionValues.length) {
                    let enValue = [];
                    let optionValueErrorCount = 0;
                    0 < option.length && option.map((item, index) => {
                        if( '' === OptionValues[index] || index >= OptionValues.length || undefined === OptionValues[index]){
                            optionValueErrorCount++;
                        }
                        if( '' === OptionText[index] || index >= OptionText.length || undefined === OptionText[index]){
                            optionValueErrorCount++;
                        }
                        enValue.push({'value': OptionValues[index], 'text': OptionText[index]});
                    });
                    let newFieldObj = {
                            'control': fieldType,
                            'required': require,
                            'label': LabelName,
                            'id': ID,
                            'className': wrapperClass,
                            'name': ID,
                            'values': enValue
                    };
                    if( 0 === optionValueErrorCount ){
                        this.props.handleAddField(newFieldObj);
                    }else{
                        this.setState({errorMsg: true});
                    }
                } else {
                    this.setState({errorMsg: true});
                }
            } else if ('File Upload' === fieldType) {
                const uploadOptions = this.state.uploadOptions[0];
                let allowedOption = [];
                for (let key in uploadOptions) {
                    if (uploadOptions.hasOwnProperty(key)) {
                        uploadOptions[key] && allowedOption.push(key);
                    }
                }
                if ('' !== ButtonLabel1 && 0 < allowedOption.length) {
                    let newFieldObj = {
                            'control': fieldType,
                            'required': require,
                            'label': LabelName,
                            'id': ID,
                            'className': wrapperClass,
                            'name': ID,
                            'button1': ButtonLabel1,
                            'uploadOptions': uploadOptions
                    };
                    this.props.handleAddField(newFieldObj);
                } else {
                    this.setState({errorMsg: true});
                }
            } else if ('Hidden' === fieldType) {
                let newFieldObj = {
                    'type': 'hidden',
                    'control': fieldType,
                    'required': require,
                    'label': LabelName,
                    'id': ID,
                    'className': wrapperClass,
                    'name': ID,
                    'value': fieldValue
                };
                this.props.handleAddField(newFieldObj);
            } else if ('Google-Captcha' === fieldType) {
                let newFieldObj = {
                    'control': fieldType,
                    'required': require,
                    'label': LabelName,
                    'id': ID,
                    'className': wrapperClass,
                    'name': ID,
                };
                this.props.handleAddField(newFieldObj);
            } else if ('Display Text' === fieldType) {
                let newFieldObj = {
                    'control': fieldType,
                    'required': require,
                    'label': LabelName,
                    'id': ID,
                    'className': wrapperClass,
                    'name': ID,
                    'text': setMessage
                };
                this.props.handleAddField(newFieldObj);
            } else if ('Consent' === fieldType) {
                console.log( consentLabel );
                console.log( consentText );
                if( '' !== consentText && '' !== consentLabel ) { 
                    let newFieldObj = {
                        'control': fieldType,
                        'required': require,
                        'label': consentLabel,
                        'id': 'consent',
                        'className': wrapperClass,
                        'name': 'consent',
                        'value': 'y',
                        'text': consentText
                    };
                    this.props.handleAddField(newFieldObj);
                } else {
                    this.setState({errorMsg: true});
                }
            } else if ('Button' === fieldType) {
                if( '' !== ID ) {
                    let newFieldObj = {
                        'control': fieldType,
                        'required': require,
                        'label': LabelName,
                        'id': ID,
                        'className': wrapperClass,
                        'name': ID,
                        'button_type': buttonType
                    };
                    if( 'submit' === buttonType ) {
                        newFieldObj.wrap_style = this.state.wrapBtnStyle;
                    }
                    this.props.handleAddField(newFieldObj);
                } else {
                    this.setState({errorMsg: true});
                }
            }
        } else {
            this.setState({errorMsg: true});
        }
    };

    handleRequiredCheck = (event) => {
        let checked = event.target.checked;
        this.setState({require: checked});
    };
    handleWrapStyle = (event) => {
        let checked = event.target.checked;
        this.setState({wrapStyle: checked});
    };
    handleButtonWrapStyle = (event) => {
        let checked = event.target.checked;
        this.setState({wrapBtnStyle: checked});
    };
    handleAllowMultiple = (event) => {
        let checked = event.target.checked;
        this.setState({multipleOption: checked});
    };
    addNewOptionHandle = () => {
        const optionLength = this.state.option.length;
        let option = this.state.option;
        option.push({
            'label': `Option${optionLength + 1}`
        });
        $('.multiple-option-group').animate({scrollTop: $('.option-wrap:last').offset().top}, 500);
        this.setState({option});
    };
    deleteOption = (event) => {
        const currentIndex = event.currentTarget.attributes.getNamedItem('index').value;
        this.setState({option: this.state.option.filter((cItem, index) => parseInt(index) !== parseInt(currentIndex))});
        this.setState({OptionValues: this.state.OptionValues.filter((cItem, index) => parseInt(index) !== parseInt(currentIndex))});
    };

    handleChangeUploadOption = (event) => {
        let checked = event.target.checked;
        const currentElement = event.currentTarget.attributes.getNamedItem('id').value;
        let uploadOptions = this.state.uploadOptions;
        uploadOptions[0][currentElement] = checked;
        this.setState({uploadOptions});
    };
    handleOptionChange = (i, event) => {
        let optionValues = [...this.state.OptionValues];
        optionValues[i] = event.target.value;
        this.setState({OptionValues: optionValues});
    };
    handleOptionTextChange = (i, event) => {
        let optionText = [...this.state.OptionText];
        optionText[i] = event.target.value;
        this.setState({OptionText: optionText});
    };
    handleOptionEditorChange = (i, content, editor) => {
        let optionText = [...this.state.OptionText];
        optionText[i] = content;
        this.setState({OptionText: optionText});
    };

    render() {
        const {LabelName, FieldName, wrapperClass, fieldType, option, OptionValues, OptionText, ButtonLabel1, uploadOptions, fieldValue, setMessage, consentLabel, consentText, buttonType} = this.state;
        return (
            <div className="modal-main">    
                <div className="modal-wrap">
                    <div className="modal-inner">
                        <span className="dashicons dashicons-no-alt main-clearbtn"
                              onClick={this.handleModalClose}></span>
                        <div className="add-field-wrap default-checkbox">
                            <div className="field-label-wrap">
                                <span>Required</span>
                            </div>
                            <div className="field-content-wrap">
                                <label htmlFor="input_checkbox" className="checkbox-container">
                                    <input id="input_checkbox" type="checkbox" onChange={this.handleRequiredCheck}/>
                                </label>
                            </div>
                        </div>
                        <div className="add-field-wrap feild-type">
                            <div className="field-label-wrap">
                                <span>Field Type<sup className="medatory"> *</sup></span>
                            </div>
                            <div className="field-content-wrap">
                                <select onChange={this.onSelectField}>
                                    <option value="">Select Field Type</option>
                                    <option value="Text Input">Text Input</option>
                                    <option value="Text Area">Text Area</option>
                                    <option value="Radio">Radio</option>
                                    <option value="Checkbox">Checkbox</option>
                                    <option value="Dropdown Select">Dropdown Select</option>
                                    <option value="File Upload">File Upload</option>
                                    <option value="Hidden">Hidden</option>
                                    <option value="Google-Captcha">Google Captcha</option>
                                    <option value="Display Text">Display Text</option>
                                    <option value="Consent">Consent</option>
                                    <option value="Button">Button</option>

                                </select>
                            </div>
                        </div>
                        {'Hidden' !== fieldType && 'Display Text' !== fieldType && 'Consent' !== fieldType && 'Google-Captcha' !== fieldType &&
                        <div className="add-field-wrap label-name">
                            <div className="field-label-wrap">
                                <span>Label<sup className="medatory"> *</sup></span>
                            </div>
                            <div className="field-content-wrap">
                                <label className="en-field" htmlFor="LabelName">
                                    <input
                                        type="text"
                                        name="LabelName"
                                        id="LabelName"
                                        value={LabelName}
                                        className="form-control"
                                        onChange={this.handleChange}
                                        placeholder="Type Label"
                                    />
                                </label>
                            </div>
                        </div>
                        }
                        { 'Consent' === fieldType &&
                        <div className="add-field-wrap label-name">
                            <div className="field-label-wrap">
                                <span>Label<sup className="medatory"> *</sup></span>
                            </div>
                            <div className="field-content-wrap">
                                <Editor
                                    initialValue="<strong>Check the box to accept our </strong><a href=''>privacy agreement</a>"
                                    value={this.state.consentLabel ? this.state.consentLabel : consentLabel}
                                    id = 'consent-label'
                                    init={{
                                        height: 100,
                                        branding: false,
                                        force_p_newlines : false,
                                        forced_root_block : false,
                                        menubar: false,
                                        statusbar: false,
                                        paste_as_text: true,
                                        relative_urls : false,
                                        plugins: [
                                        'lists link image textcolor colorpicker paste'
                                        ],
                                        toolbar: [
                                        'bold italic | forecolor backcolor |\
                                        link | alignleft aligncenter alignright |' 
                                        ],
                                    }}
                                    onEditorChange={( newValue, editor ) => { this.setState({consentLabel: newValue}); }}
                                />
                            </div>
                        </div>
                        }
                        { 'Consent' !== fieldType && 'Google-Captcha' !== fieldType &&
                        <div className="add-field-wrap field-name">
                            <div className="field-label-wrap">
                                <span>Field Name<sup className="medatory"> *</sup></span>
                            </div>
                            <div className="field-content-wrap">
                               
                                <label className="en-field" htmlFor="FieldName">
                                    <input
                                        type="text"
                                        name="FieldName"
                                        id="FieldName"
                                        value={FieldName}
                                        className="form-control"
                                        onChange={this.handleChange}
                                        placeholder="Field Name"
                                    />
                                </label>
                            </div>
                        </div>
                        }
                        <div className="add-field-wrap field-name">
                            <div className="field-label-wrap">
                                <span>Class Name<sup className="medatory"> *</sup></span>
                            </div>
                            <div className="field-content-wrap">
                               
                                <label className="en-field" htmlFor="wrapperClass">
                                    <input
                                        type="text"
                                        name="wrapperClass"
                                        id="wrapperClass"
                                        value={wrapperClass}
                                        className="form-control"
                                        onChange={this.handleChange}
                                        placeholder="Field Class Name"
                                    />
                                </label>
                            </div>
                        </div>
                        {'Text Input' === fieldType &&
                        <div className="validation-field">
                            <div className="add-field-wrap">
                                <div className="field-label-wrap">
                                    <span>Validation Type<sup className="medatory"> *</sup></span>
                                </div>
                                <div className="field-content-wrap">
                                    <select onChange={this.onSelectValidationType}>
                                        <option value="">Select Validation Type</option>
                                        <option value="text">Text</option>
                                        <option value="tel">Mobile Number</option>
                                        <option value="number">Number</option>
                                        <option value="date">Date</option>
                                        <option value="time">Time</option>
                                        <option value="email">Email Address</option>
                                        <option value="url">URL</option>

                                    </select>
                                </div>
                            </div>
                        </div>
                        }
                        { ( this.state.validationType && 'email' === this.state.validationType ) &&
                            <div className="add-field-wrap email-wrap-checkbox">
                                <div className="field-label-wrap">
                                    <span>Apply Styling</span>
                                </div>
                                <div className="field-content-wrap">
                                    <label className="checkbox-container">
                                        <input id="input_checkbox" type="checkbox"
                                            onChange={this.handleWrapStyle}/>
                                    </label>
                                </div>
                            </div>
                        }
                        {'Text Area' === fieldType &&
                        <div className="validation-field">

                        </div>
                        }
                        {'Dropdown Select' === fieldType &&
                        <div className="validation-field">
                            <div className="add-field-wrap">
                                <div className="field-content-wrap">
                                    <input type="checkbox" className="dff-multiple" name="multiple" id="multiple-allow"
                                           onChange={this.handleAllowMultiple}/>
                                    <label htmlFor="multiple-allow">Allow Multiple Selections</label>
                                </div>
                            </div>
                            <div className="add-field-wrap">
                                <div className="field-label-wrap">
                                    <span>Add Options<sup className="medatory"> *</sup></span>
                                </div>
                                <div className="field-content-wrap">
                                    <div className="multiple-option">
                                        <div className="multiple-option-group">
                                            {
                                                0 < option.length && option.map((item, index) => (
                                                    <Fragment key={index}>
                                                        <div className="option-wrap">
                                                            <label className="en-field" htmlFor={`option_${index}`}>
                                                                <input
                                                                    type="text"
                                                                    name={`option_${index}`}
                                                                    id={`option_${index}`}
                                                                    value={OptionText[index] ? OptionText[index] : ''}
                                                                    className="form-control"
                                                                    onChange={this.handleOptionTextChange.bind(this, index)}
                                                                    placeholder="Option label"
                                                                />
                                                            </label>
                                                            <label className="en-field" htmlFor={`option_${index}`}>
                                                                <input
                                                                    type="text"
                                                                    name={`option_${index}`}
                                                                    id={`option_${index}`}
                                                                    value={OptionValues[index] ? OptionValues[index] : ''}
                                                                    className="form-control"
                                                                    onChange={this.handleOptionChange.bind(this, index)}
                                                                    placeholder="Option value"
                                                                />
                                                            </label>
                                                            <span
                                                                className="dashicons dashicons-no-alt remove-option-text"
                                                                index={index} onClick={this.deleteOption}></span>
                                                        </div>
                                                    </Fragment>
                                                ))
                                            }
                                        </div>
                                        <div className="add-new-option-text" onClick={this.addNewOptionHandle}>
                                            <span className="dashicons dashicons-plus-alt2"></span>
                                            <span>Add Option</span>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                        }
                        {'Radio' === fieldType &&
                        <div className="validation-field">
                            <div className="add-field-wrap">
                                <div className="field-label-wrap">
                                    <span>Add Options<sup className="medatory"> *</sup></span>
                                </div>
                                <div className="field-content-wrap">
                                    <div className="multiple-option">
                                        <div className="multiple-option-group">
                                            {
                                                0 < option.length && option.map((item, index) => (
                                                    <Fragment key={index}>
                                                        <div className="option-wrap">
                                                            <label className="en-field" htmlFor={`option_${index}`}>
                                                                <input
                                                                    type="text"
                                                                    name={`option_${index}`}
                                                                    id={`option_${index}`}
                                                                    value={OptionText[index] ? OptionText[index] : ''}
                                                                    className="form-control"
                                                                    onChange={this.handleOptionTextChange.bind(this, index)}
                                                                    placeholder="Option label"
                                                                />
                                                            </label>
                                                            <label className="en-field" htmlFor={`option_${index}`}>
                                                                <input
                                                                    type="text"
                                                                    name={`option_${index}`}
                                                                    id={`option_${index}`}
                                                                    value={OptionValues[index] ? OptionValues[index] : ''}
                                                                    className="form-control"
                                                                    onChange={this.handleOptionChange.bind(this, index)}
                                                                    placeholder="Option value"
                                                                />
                                                            </label>
                                                            <span
                                                                className="dashicons dashicons-no-alt remove-option-text"
                                                                index={index} onClick={this.deleteOption}></span>
                                                        </div>
                                                    </Fragment>
                                                ))
                                            }
                                        </div>
                                        <div className="add-new-option-text" onClick={this.addNewOptionHandle}>
                                            <span className="dashicons dashicons-plus-alt2"></span>
                                            <span>Add Option</span>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                        }
                        {'Checkbox' === fieldType &&
                        <div className="validation-field">
                            <div className="add-field-wrap">
                                <div className="field-label-wrap">
                                    <span>Value<sup className="medatory"> *</sup></span>
                                </div>
                                <div className="field-content-wrap">
                                    <div className="multiple-option">
                                        <div className="multiple-option-group">
                                            {
                                                0 < option.length && option.map((item, index) => (
                                                    <Fragment key={index}>
                                                        <div className="option-wrap">
                                                                <label className="en-field" htmlFor={`option_${index}`}>
                                                                    <input
                                                                        type="text"
                                                                        name={`option_${index}`}
                                                                        id={`option_${index}`}
                                                                        value={OptionText[index] ? OptionText[index] : ''}
                                                                        className="form-control"
                                                                        onChange={this.handleOptionTextChange.bind(this, index)}
                                                                        placeholder="Option label"
                                                                    />
                                                                </label>
                                                                <label className="en-field" htmlFor={`option_${index}`}>
                                                                    <input
                                                                        type="text"
                                                                        name={`option_val_${index}`}
                                                                        id={`option_val_${index}`}
                                                                        value={OptionValues[index] ? OptionValues[index] : ''}
                                                                        className="form-control"
                                                                        onChange={this.handleOptionChange.bind(this, index)}
                                                                        placeholder="Option value"
                                                                        dataType="Value"
                                                                    />
                                                                </label>
                                                                <span className="dashicons dashicons-no-alt remove-option-text"
                                                                index={index} onClick={this.deleteOption}></span>
                                                        </div>
                                                    </Fragment>
                                                ))
                                            }
                                        </div>
                                        <div className="add-new-option-text" onClick={this.addNewOptionHandle}>
                                            <span className="dashicons dashicons-plus-alt2"></span>
                                            <span>Add Option</span>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                        }
                        {'File Upload' === fieldType &&
                        <div className="validation-field">
                            <div className="add-field-wrap">
                                <div className="field-label-wrap"><span>Upload Options<sup className="medatory"> *</sup></span>
                                </div>
                                <div className="field-content-wrap">
                                    <div className="multiple-check-option">
                                        <div className="check-option-wrap">
                                            <label htmlFor="pdf">
                                                <input name="uploadOption[]" checked={uploadOptions[0].pdf}
                                                       type="checkbox" id="pdf"
                                                       onChange={this.handleChangeUploadOption}/>
                                            </label> .pdf
                                        </div>
                                        <div className="check-option-wrap">
                                            <label htmlFor="doc">
                                                <input name="uploadOption[]" checked={uploadOptions[0].doc}
                                                       type="checkbox" id="doc"
                                                       onChange={this.handleChangeUploadOption}/>
                                            </label> .doc
                                        </div>
                                        <div className="check-option-wrap">
                                            <label htmlFor="png">
                                                <input name="uploadOption[]" checked={uploadOptions[0].png}
                                                       type="checkbox" id="png"
                                                       onChange={this.handleChangeUploadOption}/>
                                            </label> .png
                                        </div>
                                        <div className="check-option-wrap">
                                            <label htmlFor="xlsx">
                                                <input name="uploadOption[]" checked={uploadOptions[0].xlsx}
                                                       type="checkbox" id="xlsx"
                                                       onChange={this.handleChangeUploadOption}/>
                                            </label> .xlsx
                                        </div>
                                        <div className="check-option-wrap">
                                            <label htmlFor="pptx">
                                                <input name="uploadOption[]" checked={uploadOptions[0].pptx}
                                                       type="checkbox" id="pptx"
                                                       onChange={this.handleChangeUploadOption}/>
                                            </label> .pptx
                                        </div>
                                        <div className="check-option-wrap">
                                            <label htmlFor="jpg">
                                                <input name="uploadOption[]" checked={uploadOptions[0].jpg}
                                                       type="checkbox" id="jpg"
                                                       onChange={this.handleChangeUploadOption}/>
                                            </label> .jpg
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <div className="add-field-wrap">
                                <div className="field-label-wrap">
                                    <span>Button Label 1<sup className="medatory"> *</sup></span>
                                </div>
                                <div className="field-content-wrap">
                                    <div className="multiple-option">
                                        <div className="multiple-option-group">
                                            <div className="option-wrap">
                                                <label className="en-field" htmlFor="ButtonLabel1">
                                                    <input
                                                        type="text"
                                                        name="ButtonLabel1"
                                                        id="ButtonLabel1"
                                                        value={ButtonLabel1}
                                                        className="form-control"
                                                        onChange={this.handleChange}
                                                        placeholder="Type Label"
                                                    />
                                                </label>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                        }
                        {'Hidden' === fieldType && 
                            <div className="validation-field">
                            <div className="add-field-wrap">
                                <div className="field-label-wrap">
                                    <span>Field Value</span>
                                </div>
                                <div className="field-content-wrap">
                                    <label className="en-field" htmlFor="fieldValue">
                                        <input
                                            type="text"
                                            name="fieldValue"
                                            id="fieldValue"
                                            value={fieldValue}
                                            className="form-control"
                                            onChange={this.handleChange}
                                            placeholder="Value"
                                        />
                                    </label>
                                </div>
                            </div>
                        </div>
                        }
                        {'Display Text' === fieldType && 
                        <div className="validation-field">
                            <div className="add-field-wrap">
                                <div className="field-label-wrap">
                                    <span>Field Value</span>
                                </div>
                                <div className="field-content-wrap">
                                    <Editor
                                        value={this.state.setMessage ? this.state.setMessage : ''}
                                        init={{
                                            height: 70,
                                            branding: false,
                                            force_p_newlines : false,
                                            forced_root_block : false,
                                            menubar: false,
                                            statusbar: false,
                                            paste_as_text: true,
                                            relative_urls : false,
                                            plugins: [
                                            'lists link image textcolor colorpicker paste'
                                            ],
                                            toolbar: [
                                            'bold italic | forecolor backcolor |\
                                            link | alignleft aligncenter alignright |' 
                                            ],
                                        }}
                                        onEditorChange={e => this.setState({ setMessage : e })}
                                    />
                                </div>
                            </div>
                        </div>
                        }
                        {'Consent' === fieldType && 
                        <div className="validation-field">
                            <div className="add-field-wrap">
                                <div className="field-label-wrap">
                                    <span>Consent Text<sup class="medatory"> *</sup></span>
                                </div>
                                <div className="field-content-wrap">
                                    <Editor
                                        initialValue=""
                                        value={this.state.consentText ? this.state.consentText : consentText}
                                        init={{
                                            height: 70,
                                            branding: false,
                                            force_p_newlines : false,
                                            forced_root_block : false,
                                            menubar: false,
                                            statusbar: false,
                                            paste_as_text: true,
                                            relative_urls : false,
                                            plugins: [
                                            'lists link image textcolor colorpicker paste'
                                            ],
                                            toolbar: [
                                            'bold italic | forecolor backcolor |\
                                            link | alignleft aligncenter alignright |' 
                                            ],
                                        }}
                                        onEditorChange={e => this.setState({ consentText : e })}
                                    />
                                </div>
                            </div>
                        </div>
                        }
                        {'Button' === fieldType &&
                        <div className="validation-field">
                            <div className="add-field-wrap">
                                <div className="field-label-wrap">
                                    <span>Button Type</span>
                                </div>
                                <div className="field-content-wrap">
                                    <select onChange={this.onSelectButtonType}>
                                        <option value="">Select Button Type</option>
                                        <option value="submit">Submit</option>
                                        <option value="reset">Reset</option>
                                        <option value="button">Next</option>
                                    </select>
                                </div>
                            </div>
                        </div>
                        }
                        { ( 'Button' === fieldType && 'submit' === this.state.buttonType ) &&
                            <div className="add-field-wrap email-wrap-checkbox">
                                <div className="field-label-wrap">
                                    <span>Apply Styling</span>
                                </div>
                                <div className="field-content-wrap">
                                    <label className="checkbox-container">
                                        <input id="input_checkbox" type="checkbox"
                                            onChange={this.handleButtonWrapStyle}/>
                                    </label>
                                </div>
                            </div>
                        }
                        <div className="button-wrapper add-field-wrap">
                            <div className="field-content-wrap">
                                <input type="button" value="Save" className="button button-primary"
                                       onClick={this.handleSaveNewField}/>
                                <input type="button" value="Cancel" className="button button-primary"
                                       onClick={this.handleModalClose}/>
                            </div>
                            {this.state.errorMsg &&
                            <div className="error-msg">Please complete all required fields (indicated with *).</div>}
                        </div>
                    </div>
                </div>
            </div>
        );
    }
}

export default AddNewFieldModal;
AddNewFieldModal.propTypes = {
    handleAddField: PropTypes.func.isRequired,
    handleModelClose: PropTypes.func.isRequired,
};
