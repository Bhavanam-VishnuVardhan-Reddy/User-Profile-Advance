import { Component } from 'react';
import './index.css';
import { StarOutlined, CloseOutlined } from '@ant-design/icons';

class Modal extends Component{
    constructor(props){
        super(props);
        const{user}=props
        const{name,email,phone,website}=user
        this.state = {name,email,phone,website};
    }

    onChangeName = (event) => {
        this.setState({name: event.target.value});
    }

    onChangeEmail = (event) => {
        this.setState({email: event.target.value});
    }

    onChangePhone = (event) => {
        this.setState({phone: event.target.value});
    }

    onChangeWebsite = (event) => {
        this.setState({website: event.target.value});
    }

    closeModel = () => {
        const{onClose}=this.props
        onClose();
    }

    onSaveForm = (event)=>{
        event.preventDefault();
        const{onSave}=this.props
        const{name,email,phone,website}=this.state
        if(name === '' || email === '' || phone === '' || website === '' || !/^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$/.test(email)){
            return;
        }
        onSave(this.state);
    }

    render(){
        const { name, email, phone, website } = this.state;
        return (
            <div className="modal-overlay" tabIndex={-1} aria-modal="true" role="dialog">
                <div className="modal-content">
                    <div className="modal-header">
                        <h1 style={{margin:0}}>Basic Modal</h1>
                        <button onClick={this.closeModel} aria-label="Close" className="modal-close-btn"><CloseOutlined /></button>
                    </div>
                    <hr/>
                    <div>
                        <form onSubmit={this.onSaveForm}>
                            <div>
                                <StarOutlined style={{color:'#faad14', marginRight:4}} />
                                <label htmlFor="name">Name:</label>
                                <input id="name" type="text" value={name} onChange={this.onChangeName}/><br/>
                                {name === '' && <span style={{color:'red'}}>This field is required</span>}
                            </div>
                            <div>
                                <StarOutlined style={{color:'#faad14', marginRight:4}} />
                                <label htmlFor="email">Email:</label>
                                <input id="email" type="email" value={email} onChange={this.onChangeEmail}/>
                                {email === '' && <span style={{color:'red'}}>This field is required</span>}
                                {email !== '' && !/^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$/.test(email) && <span style={{color:'red'}}>Invalid email address</span>}
                            </div>
                            <div>
                                <StarOutlined style={{color:'#faad14', marginRight:4}} />
                                <label htmlFor="phone">Phone:</label>
                                <input id="phone" type="tel" value={phone} onChange={this.onChangePhone}/>
                                {phone === '' && <span style={{color:'red'}}>This field is required</span>}
                            </div>
                            <div>
                                <StarOutlined style={{color:'#faad14', marginRight:4}} />
                                <label htmlFor="website">Website:</label>
                                <input id="website" type="text" value={website} onChange={this.onChangeWebsite}/>
                                {website === '' && <span style={{color:'red'}}>This field is required</span>}
                            </div>
                            <hr/>
                            <div style={{display:'flex',gap:'8px'}}>
                                <input type='button' value='Cancel' onClick={this.closeModel}/>
                                <input type='submit' value='Ok'/>
                            </div>
                        </form>
                    </div>
                </div>
            </div>
        )
    }
}

export default Modal;