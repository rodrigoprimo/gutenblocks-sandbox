import React, {Component} from 'react';
import ReactDOM from 'react-dom';
import AdditionalFields from './AdditionalFields.jsx';


class Main extends Component {
    constructor(props) {
        super(props);
        this.state = {
            postID: window.formBuilderObj.postID,
            restUrl: window.formBuilderObj.restURL+'/wp-json/wp/v2/',
            contactFormData: [],
            response: false
        };
    }

    componentDidMount() {
        if (null !== document.getElementById('custom_contact_form')) {
            let body = document.body;
            body.classList.add('is-loading');
            const requestOptions = {
                method: 'POST',
                headers: {
                    Accept: 'application/json',
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    postID: this.state.postID,
                }),
            };
            fetch(`${this.state.restUrl}get-contact-form`, requestOptions)
                .then(response => response.json())
                .then(data => {
                    if (data.success) {
                        let contactFormData = [];
                        if (0 < data.contact_form_data.length) {
                            data.contact_form_data.map((item, index) => {
                                if( item !== null){
                                    contactFormData.push(item);
                                }
                            });
                        }
                        body.classList.remove('is-loading');
                        this.setState({contactFormData: contactFormData, response: true});

                    }
                });
        }
    }

    handleSave = (event) => {
        event.preventDefault();
        if( '' === $('.post-type-contact-forms #titlewrap input').val() ){
            alert('Please enter a title to publish this contact form.');
        }else{
            let body = document.body;
            body.classList.add('is-loading');
            const requestOptions = {
                method: 'POST',
                headers: {
                    Accept: 'application/json',
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    postID: this.state.postID,
                    contactFormData: this.state.contactFormData,
                }),
            };
            fetch(`${this.state.restUrl}update-contact-form`, requestOptions)
                .then(response => response.json())
                .then(data => {
                    if (data.success) {
                        $('#publish').trigger('click');
                    }
                });
        }


    };
    allFieldsData = (data) => {
        this.setState({contactFormData: data});
    };

    render() {
        const {response, contactFormData} = this.state;
        return (
            <div id="contact-template" className="contact-template">
                <div className="button-wrap">
                    <button className="button button-primary btn-save" onClick={this.handleSave}>Save</button>
                </div>
                <div className="additional-field-main">
                    {response &&
                    <AdditionalFields wpObject={window.formBuilderObj} contactFormData={contactFormData}
                                      allFieldsData={this.allFieldsData}/>}
                </div>
            </div>
        );
    }
}

export default Main;

document.addEventListener('DOMContentLoaded', function () {
    if (null !== document.getElementById('contact-form-wrap')) {
        ReactDOM.render(<Main/>, document.getElementById('contact-form-wrap'));
    }
});


