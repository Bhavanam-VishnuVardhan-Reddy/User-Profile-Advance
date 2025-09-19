import { useState } from "react";
import { MailOutlined, PhoneOutlined, GlobalOutlined, HeartOutlined, EditOutlined, DeleteOutlined } from '@ant-design/icons';
import './index.css';

function Card(props){
    const [isLiked, setIsLiked] = useState(false);

    const {user,onDelete,onEdit} = props;
    const {name,email,phone,website,id} = user;

    const onToggleLike = () => {
        setIsLiked(prevState => !prevState);
    }

    const onDeleted = () => {
        onDelete(id);
    }

    const onEditUser = () => {
        onEdit(id);
    }

    return(
        <div className="user-card">
            <img
                src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${encodeURIComponent(name)}&mood=happy`}
                alt="avatar"
            />
            <h3>{name}</h3>
            <p><MailOutlined /> {email}</p>
            <p><PhoneOutlined /> {phone}</p>
            <p><GlobalOutlined /> {website}</p>
            <div className="user-actions">
                <button onClick={onToggleLike} title={isLiked ? "Unlike" : "Like"}>
                    {isLiked ? <HeartOutlined style={{color:'#f5222d'}} /> : <HeartOutlined />}
                </button>
                <hr/>
                <button onClick={onEditUser} title="Edit"><EditOutlined /></button>
                <button onClick={onDeleted} title="Delete"><DeleteOutlined /></button>
            </div>
        </div>
    )
}

export default Card;