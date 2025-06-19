import React, {Component, Fragment} from 'react';
import AddNewFieldModal from './AddNewFieldModal.jsx';
import EditFieldModal from './editFieldModal.jsx';
import {confirmAlert} from 'react-confirm-alert';
import PropTypes from 'prop-types';

class AdditionalFields extends Component {
    constructor(props) {
        super(props);
        this.state = {
            modalPopup: false,
            contactFormData: this.props.contactFormData,
            addtionalFieldsObj: [],
            editFieldData: [],
            editModalField: false,
            editIndex: 0,
        };

    }

    componentDidMount() {
        if (null !== document.getElementById('additional-fields-wrap')) {
            let addtionalFieldsObj = [];
            let i = 0;
            0 < this.state.contactFormData.length &&
            this.state.contactFormData.map((item, index) => {
                if (null !== item) {
                    addtionalFieldsObj.push(item);
                }
            });
            this.setState({addtionalFieldsObj});
        }
    }

    handleModal = (event) => {
        event.preventDefault();
        this.setState({modalPopup: true});
    };
    handleModelClose = event => {
        this.setState({modalPopup: false});
    };
    handleAddField = (newFieldObj) => {
        let addtionalFieldsObj = this.state.addtionalFieldsObj;
        let contactFormData = this.state.contactFormData;
        addtionalFieldsObj.push(newFieldObj);
        contactFormData.push(newFieldObj);
        this.props.allFieldsData(contactFormData);
        this.setState({
            addtionalFieldsObj: addtionalFieldsObj,
            contactFormData: contactFormData,
            modalPopup: false
        });

    };
    handleEditedFieldData = (newFieldObj) => {
        let addtionalFieldsObj = this.state.addtionalFieldsObj;
        let contactFormData = this.state.contactFormData;
        const editIndex = this.state.editIndex;
        addtionalFieldsObj[editIndex] = newFieldObj[0];
        contactFormData[parseInt(editIndex)] = newFieldObj[0];
        this.props.allFieldsData(contactFormData);
        this.setState({
            addtionalFieldsObj: addtionalFieldsObj,
            contactFormData: contactFormData,
            editModalField: false
        });

    };
    handleDeleteField = (event) => {
        const currentIndex = event.currentTarget.attributes.getNamedItem('index').value;
        confirmAlert({
            customUI: ({onClose}) => {
                return (
                    <div className='custom-ui'>
                        <h1>Confirmation</h1>
                        <p className="del-msg">Are you sure you wish to delete this field?</p>
                        <div className="react-button-group">
                            <button onClick={onClose} className="btn-cancel">No</button>
                            <button
                                onClick={(e) => {
                                    let contactFormData = this.state.contactFormData;
                                    contactFormData = contactFormData.filter((cItem, index) => parseInt(index) !== parseInt(currentIndex) );
                                    this.props.allFieldsData(contactFormData);
                                    this.setState({addtionalFieldsObj: this.state.addtionalFieldsObj.filter((cItem, index) => parseInt(index) !== parseInt(currentIndex))});
                                    
                                    this.setState({contactFormData: contactFormData});
                                    onClose();
                                }}
                                className="btn-yes"
                            >
                                Yes, Delete it!
                                <span className="dashicons dashicons-update spinner-icon"></span>
                            </button>
                        </div>
                    </div>
                );
            }
        });
    };
    handleMoveUp = (event) => {
        const {addtionalFieldsObj} = this.state;
        let addtionalFieldsSwapObj = addtionalFieldsObj;
        const currentIndex = event.currentTarget.attributes.getNamedItem('index').value;
        const UpElementIndex = parseInt(currentIndex) - 1;

        var b = addtionalFieldsSwapObj[currentIndex];
        addtionalFieldsSwapObj[currentIndex] = addtionalFieldsSwapObj[UpElementIndex];
        addtionalFieldsSwapObj[UpElementIndex] = b;

        const contactFormSwapObj = [...addtionalFieldsSwapObj];
        this.props.allFieldsData(contactFormSwapObj);
        this.setState({addtionalFieldsObj: addtionalFieldsSwapObj, contactFormData: contactFormSwapObj});

    };
    handleMoveDown = (event) => {
        const {modalPopup, addtionalFieldsObj, contactFormData} = this.state;
        let addtionalFieldsSwapObj = addtionalFieldsObj;
        const currentIndex = event.currentTarget.attributes.getNamedItem('index').value;
        const downElementIndex = parseInt(currentIndex) + 1;

        var b = addtionalFieldsSwapObj[currentIndex];
        addtionalFieldsSwapObj[currentIndex] = addtionalFieldsSwapObj[downElementIndex];
        addtionalFieldsSwapObj[downElementIndex] = b;

        const contactFormSwapObj = [...addtionalFieldsSwapObj];
        this.props.allFieldsData(contactFormSwapObj);

        this.setState({addtionalFieldsObj: addtionalFieldsSwapObj, contactFormData: contactFormSwapObj});

    };
    camelCase = (str) => {
        return str.replace(/(?:^\w|[A-Z]|\b\w)/g, function (word, index) {
            return 0 == index ? word.toLowerCase() : word.toUpperCase();
        }).replace(/\s+/g, '');
    };

    handleEditField = (event) => {
        const currentIndex = event.currentTarget.attributes.getNamedItem('index').value;
        let editFieldData = [];
        editFieldData.push(this.state.addtionalFieldsObj[currentIndex]);
        this.setState({editModalField: true, editFieldData: editFieldData, editIndex: currentIndex});
    };
    handleEditModelClose = () => {
        this.setState({editModalField: false});
    };

    render() {
        const {modalPopup, addtionalFieldsObj, editModalField, editFieldData} = this.state;
        return (
            <div id="additional-fields-wrap" className="additional-fields-wrap">
                <h3>Form Fields</h3>
                <div className="add-new-fields-wrap" id="add-new-fields-wrap">
                    {
                        0 < addtionalFieldsObj.length && addtionalFieldsObj.map((item, index) => {
                            const enArr = item;
                            return (
                                <Fragment key={index}>
                                    {'Text Input' === enArr.control &&
                                    <div className="field-wrap">
                                        <div className="field-inner">
                                            <div className="field-container en-field">
                                                <span className="field-label">{enArr.label}{enArr.required &&
                                                <sup className="medatory"> *</sup>}</span>
                                                    <label htmlFor={enArr.id} className="screen-reader-text">{enArr.label}</label>
                                                    <input
                                                        type={enArr.type}
                                                        name={enArr.id}
                                                        id={enArr.id}
                                                        value={this.state[enArr.id]}
                                                        className={enArr.className}
                                                        onChange={this.handleChange}
                                                    />
                                            </div>
                                        </div>
                                        <div className="field-controles">
                                            <a className="controle-edit" index={index}
                                               onClick={this.handleEditField}><span
                                                className="dashicons dashicons-edit"></span></a>
                                            <a className="controle-delete" index={index}
                                               onClick={this.handleDeleteField}><span
                                                className="dashicons dashicons-trash"></span></a>
                                            <a className="controle-move-up" index={index}
                                               onClick={this.handleMoveUp}><span
                                                className="dashicons dashicons-arrow-up-alt"></span> Move Up</a>
                                            <a className="controle-move-down" index={index}
                                               onClick={this.handleMoveDown}><span
                                                className="dashicons dashicons-arrow-down-alt"></span> Move Down</a>
                                        </div>
                                    </div>
                                    }
                                    {'Text Area' === enArr.control &&
                                    <div className="field-wrap">
                                        <div className="field-inner">
                                            <div className="field-container en-field">
                                                <span className="field-label">{enArr.label}{enArr.required &&
                                                <sup className="medatory"> *</sup>}</span>
                                                    <label htmlFor={enArr.id} className="screen-reader-text">{enArr.label}</label>
                                                       <textarea
                                                           type="textarea"
                                                           className={enArr.className}
                                                           name={enArr.id}
                                                           id={enArr.id}
                                                           value={this.state[enArr.id]}
                                                           onChange={this.handleChange}
                                                       >
                                                       </textarea>
                                            </div>
                                        </div>
                                        <div className="field-controles">
                                            <a className="controle-edit" index={index}
                                               onClick={this.handleEditField}><span
                                                className="dashicons dashicons-edit"></span></a>
                                            <a className="controle-delete" index={index}
                                               onClick={this.handleDeleteField}><span
                                                className="dashicons dashicons-trash"></span></a>
                                            <a className="controle-move-up" index={index}
                                               onClick={this.handleMoveUp}><span
                                                className="dashicons dashicons-arrow-up-alt"></span> Move Up</a>
                                            <a className="controle-move-down" index={index}
                                               onClick={this.handleMoveDown}><span
                                                className="dashicons dashicons-arrow-down-alt"></span> Move Down</a>
                                        </div>
                                    </div>
                                    }
                                    {'Dropdown Select' === enArr.control &&
                                    <div className="field-wrap">
                                        <div className="field-inner">
                                            <div className="field-container en-field">
                                                <span className="field-label">{enArr.label}{enArr.required && <sup className="medatory"> *</sup>}</span>
                                                <label htmlFor={enArr.id} className="screen-reader-text">{enArr.label}</label>
                                                <select className={enArr.className} name={enArr.id}
                                                        multiple={enArr.multiple} id={enArr.id}>
                                                    {0 < enArr.values.length && enArr.values.map((optionItem, i) => (
                                                        <option key={i}
                                                                value={optionItem.value}>{optionItem.text}</option>
                                                    ))
                                                    }
                                                </select>
                                            </div>
                                        </div>
                                        <div className="field-controles">
                                            <a className="controle-edit" index={index}
                                               onClick={this.handleEditField}><span
                                                className="dashicons dashicons-edit"></span></a>
                                            <a className="controle-delete" index={index}
                                               onClick={this.handleDeleteField}><span
                                                className="dashicons dashicons-trash"></span></a>
                                            <a className="controle-move-up" index={index}
                                               onClick={this.handleMoveUp}><span
                                                className="dashicons dashicons-arrow-up-alt"></span> Move Up</a>
                                            <a className="controle-move-down" index={index}
                                               onClick={this.handleMoveDown}><span
                                                className="dashicons dashicons-arrow-down-alt"></span> Move Down</a>
                                        </div>
                                    </div>
                                    }
                                    {'Radio' === enArr.control &&
                                    <div className="field-wrap">
                                        <div className="field-inner">
                                            <div className="field-container en-field">
                                                <span className="field-label">{enArr.label}{enArr.required &&
                                                <sup className="medatory"> *</sup>}</span>
                                                <div className="radio-group">
                                                    {0 < enArr.values.length && enArr.values.map((optionItem, i) => (
                                                        <div className="formbuilder-radio" key={i}>
                                                            <input
                                                                name={enArr.id}
                                                                id={`${enArr.id}${i}`}
                                                                value={optionItem.value}
                                                                type="radio"
                                                            />
                                                            <label
                                                                htmlFor={`${enArr.id}${i}`}>{optionItem.text}</label>
                                                        </div>
                                                    ))
                                                    }
                                                </div>
                                            </div>
                                        </div>
                                        <div className="field-controles">
                                            <a className="controle-edit" index={index}
                                               onClick={this.handleEditField}><span
                                                className="dashicons dashicons-edit"></span></a>
                                            <a className="controle-delete" index={index}
                                               onClick={this.handleDeleteField}><span
                                                className="dashicons dashicons-trash"></span></a>
                                            <a className="controle-move-up" index={index}
                                               onClick={this.handleMoveUp}><span
                                                className="dashicons dashicons-arrow-up-alt"></span> Move Up</a>
                                            <a className="controle-move-down" index={index}
                                               onClick={this.handleMoveDown}><span
                                                className="dashicons dashicons-arrow-down-alt"></span> Move Down</a>
                                        </div>
                                    </div>
                                    }
                                    {'Checkbox' === enArr.control &&
                                    <div className="field-wrap">
                                        <div className="field-inner">
                                            <div className="field-container en-field">
                                                <span className="field-label">{enArr.label}{enArr.required &&
                                                <sup className="medatory"> *</sup>}</span>
                                                <div className="checkbox-group">
                                                    {0 < enArr.values.length && enArr.values.map((optionItem, i) => (
                                                        <div className="formbuilder-checkbox" key={i}>
                                                            <input
                                                                name={`${enArr.id}[]`}
                                                                id={`${enArr.id}${i}`}
                                                                value={optionItem.value}
                                                                type="checkbox"
                                                            />
                                                            <label htmlFor={`${enArr.id}${i}`} dangerouslySetInnerHTML={{__html: optionItem.text }} />
                                                        </div>
                                                    ))
                                                    }
                                                </div>
                                            </div>
                                        </div>
                                        <div className="field-controles">
                                            <a className="controle-edit" index={index}
                                               onClick={this.handleEditField}><span
                                                className="dashicons dashicons-edit"></span></a>
                                            <a className="controle-delete" index={index}
                                               onClick={this.handleDeleteField}><span
                                                className="dashicons dashicons-trash"></span></a>
                                            <a className="controle-move-up" index={index}
                                               onClick={this.handleMoveUp}><span
                                                className="dashicons dashicons-arrow-up-alt"></span> Move Up</a>
                                            <a className="controle-move-down" index={index}
                                               onClick={this.handleMoveDown}><span
                                                className="dashicons dashicons-arrow-down-alt"></span> Move Down</a>
                                        </div>
                                    </div>
                                    }
                                    {'File Upload' === enArr.control &&
                                    <div className="field-wrap">
                                        <div className="field-inner">
                                            <div className="field-container en-field full-width-field">
                                                <span className="field-label">{enArr.label}{enArr.required &&
                                                <sup className="medatory"> *</sup>}</span>
                                                <div className="field-group">
                                                    <div className="file-upload-wrap">
                                                        <label htmlFor="en_filename" className="screen-reader-text">file</label>
                                                            <input
                                                                type="text"
                                                                id="en_filename"
                                                                readOnly={true}
                                                            />
                                                        <label htmlFor={enArr.id} className="screen-reader-text">{enArr.id}</label>
                                                            <input
                                                                type="file"
                                                                name={enArr.id}
                                                                id={enArr.id}
                                                                className="form-control"
                                                                style={{display: 'none'}}
                                                                onChange={() => {
                                                                    let fileinput = document.getElementById(enArr.id);
                                                                    let textinput = document.getElementById('en_filename');
                                                                    textinput.value = fileinput.value;
                                                                }}
                                                            />
                                                    </div>
                                                    <div className="button-wrap">
                                                        <label htmlFor={enArr.button1} className="screen-reader-text">{enArr.button1}</label>
                                                            <input
                                                                type="button"
                                                                name={enArr.button1}
                                                                value={enArr.button1}
                                                                id={enArr.button1}
                                                                onClick={() => {
                                                                    var fileinput = document.getElementById(enArr.id);
                                                                    fileinput.click();
                                                                }}
                                                                className="button button-primary"
                                                            />
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                        <div className="field-controles">
                                            <a className="controle-edit" index={index}
                                               onClick={this.handleEditField}><span
                                                className="dashicons dashicons-edit"></span></a>
                                            <a className="controle-delete" index={index}
                                               onClick={this.handleDeleteField}><span
                                                className="dashicons dashicons-trash"></span></a>
                                            <a className="controle-move-up" index={index}
                                               onClick={this.handleMoveUp}><span
                                                className="dashicons dashicons-arrow-up-alt"></span> Move Up</a>
                                            <a className="controle-move-down" index={index}
                                               onClick={this.handleMoveDown}><span
                                                className="dashicons dashicons-arrow-down-alt"></span> Move Down</a>
                                        </div>
                                    </div>
                                    }
                                    {'Hidden' === enArr.control && 
                                    <div className="field-wrap">
                                    <div className="field-inner">
                                        <div className="field-container en-field">
                                            <span className="field-label">{enArr.id}{enArr.required &&
                                            <sup className="medatory"> *</sup>}</span>
                                                <label htmlFor={enArr.id} className="screen-reader-text">{enArr.id}</label>
                                                <input
                                                    type='text'
                                                    name={enArr.id}
                                                    id={enArr.id}
                                                    value={enArr.value}
                                                    className={enArr.className}
                                                    onChange={this.handleChange}
                                                    disabled="disabled"
                                                />
                                        </div>
                                    </div>
                                    <div className="field-controles">
                                        <a className="controle-edit" index={index}
                                           onClick={this.handleEditField}><span
                                            className="dashicons dashicons-edit"></span></a>
                                        <a className="controle-delete" index={index}
                                           onClick={this.handleDeleteField}><span
                                            className="dashicons dashicons-trash"></span></a>
                                        <a className="controle-move-up" index={index}
                                           onClick={this.handleMoveUp}><span
                                            className="dashicons dashicons-arrow-up-alt"></span> Move Up</a>
                                        <a className="controle-move-down" index={index}
                                           onClick={this.handleMoveDown}><span
                                            className="dashicons dashicons-arrow-down-alt"></span> Move Down</a>
                                    </div>
                                </div>
                                    }
                                    {'Google-Captcha' === enArr.control && 
                                    <div className="field-wrap">
                                        <div className="field-inner">
                                            <div className="field-container google-captcha en-field">
                                                <img src=""/>
                                            </div>
                                        </div>
                                        <div className="field-controles">
                                            <a className="controle-edit" index={index}
                                            onClick={this.handleEditField}><span
                                                className="dashicons dashicons-edit"></span></a>
                                            <a className="controle-delete" index={index}
                                            onClick={this.handleDeleteField}><span
                                                className="dashicons dashicons-trash"></span></a>
                                            <a className="controle-move-up" index={index}
                                            onClick={this.handleMoveUp}><span
                                                className="dashicons dashicons-arrow-up-alt"></span> Move Up</a>
                                            <a className="controle-move-down" index={index}
                                            onClick={this.handleMoveDown}><span
                                                className="dashicons dashicons-arrow-down-alt"></span> Move Down</a>
                                        </div>
                                    </div>
                                    }
                                    {'Display Text' === enArr.control && 
                                    <div className="field-wrap">
                                        <div className="field-inner">
                                            <div className="field-container en-field">
                                                <div dangerouslySetInnerHTML={{__html: enArr.text }} />
                                            </div>
                                        </div>
                                        <div className="field-controles">
                                            <a className="controle-edit" index={index}
                                            onClick={this.handleEditField}><span
                                                className="dashicons dashicons-edit"></span></a>
                                            <a className="controle-delete" index={index}
                                            onClick={this.handleDeleteField}><span
                                                className="dashicons dashicons-trash"></span></a>
                                            <a className="controle-move-up" index={index}
                                            onClick={this.handleMoveUp}><span
                                                className="dashicons dashicons-arrow-up-alt"></span> Move Up</a>
                                            <a className="controle-move-down" index={index}
                                            onClick={this.handleMoveDown}><span
                                                className="dashicons dashicons-arrow-down-alt"></span> Move Down</a>
                                        </div>
                                    </div>
                                    }
                                    {'Consent' === enArr.control && 
                                    <div className="field-wrap">
                                        <div className="field-inner">
                                            <div className="field-container en-field">
                                            <div class="consent-label" dangerouslySetInnerHTML={{__html: enArr.label }} />
                                            {enArr.required &&
                                            <sup className="medatory"> *</sup>}
                                                <div className="checkbox-group">
                                                    <div className="formbuilder-checkbox">
                                                        <input
                                                            name={enArr.name}
                                                            id={enArr.id}
                                                            value={enArr.value}
                                                            type="checkbox"
                                                        />
                                                        <label htmlFor={enArr.id} dangerouslySetInnerHTML={{__html: enArr.text }} />
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                        <div className="field-controles">
                                            <a className="controle-edit" index={index}
                                            onClick={this.handleEditField}><span
                                                className="dashicons dashicons-edit"></span></a>
                                            <a className="controle-delete" index={index}
                                            onClick={this.handleDeleteField}><span
                                                className="dashicons dashicons-trash"></span></a>
                                            <a className="controle-move-up" index={index}
                                            onClick={this.handleMoveUp}><span
                                                className="dashicons dashicons-arrow-up-alt"></span> Move Up</a>
                                            <a className="controle-move-down" index={index}
                                            onClick={this.handleMoveDown}><span
                                                className="dashicons dashicons-arrow-down-alt"></span> Move Down</a>
                                        </div>
                                    </div>
                                    }
                                    {'Button' === enArr.control && 
                                    <div className="field-wrap">
                                        <div className="field-inner">
                                        <div className="field-container en-field">
                                            <button type={enArr.button_type} value={enArr.button_type} class="button btn btn-default" id={enArr.ID} name={enArr.ID}>{enArr.label}</button>
                                        </div>
                                        </div>
                                        <div className="field-controles">
                                            <a className="controle-edit" index={index}
                                            onClick={this.handleEditField}><span
                                                className="dashicons dashicons-edit"></span></a>
                                            <a className="controle-delete" index={index}
                                            onClick={this.handleDeleteField}><span
                                                className="dashicons dashicons-trash"></span></a>
                                            <a className="controle-move-up" index={index}
                                            onClick={this.handleMoveUp}><span
                                                className="dashicons dashicons-arrow-up-alt"></span> Move Up</a>
                                            <a className="controle-move-down" index={index}
                                            onClick={this.handleMoveDown}><span
                                                className="dashicons dashicons-arrow-down-alt"></span> Move Down</a>
                                        </div>
                                    </div>
                                    }
                                </Fragment>
                            );
                        })
                    }
                    <div className="button-wrap">
                        <button className="button button-primary btn-add-new-fields" onClick={this.handleModal}>Add New Fields</button>
                    </div>
                    {modalPopup &&
                    <div className="add-new-fields-modal"><AddNewFieldModal handleAddField={this.handleAddField}
                                                                            handleModelClose={this.handleModelClose}/>
                    </div>}
                    {editModalField &&
                    <div className="add-new-fields-modal"><EditFieldModal editFieldData={editFieldData}
                                                                          handleEditField={this.handleEditedFieldData}
                                                                          handleEditModelClose={this.handleEditModelClose}/>
                    </div>}
                </div>
            </div>
        );
    }
}

export default AdditionalFields;
AdditionalFields.propTypes = {
    allFieldsData: PropTypes.func.isRequired,
    contactFormData: PropTypes.func.isRequired,
};