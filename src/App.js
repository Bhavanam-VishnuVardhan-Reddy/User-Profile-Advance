import {useState,useEffect} from 'react';
import 'antd/dist/reset.css';
import { Row, Col } from 'antd';
import Card from './components/Card';
import Modal from './components/Modal';
import './App.css';

const statusConstants = {
  INITAL: 'initial',
  LOADING: 'loading',
  SUCCESS: 'success',
  FAILURE: 'failure',
}

function App(){
  const [userDetails,setUserDetails] = useState(null);
  const [status,setStatus] = useState(statusConstants.INITAL);
  const [isModalOpen,setIsModalOpen] = useState(false);
  const [editUserId,setEditUserId] = useState(null);

  useEffect(()=>{
    setStatus(statusConstants.LOADING);
    const fetchUserDetails = async () => {
      const response = await fetch('https://jsonplaceholder.typicode.com/users')
      if(response.ok){
        const data = await response.json();
        setUserDetails(data);
        setStatus(statusConstants.SUCCESS);
      }
      else{
        setStatus(statusConstants.FAILURE);
      }
    }
    fetchUserDetails();
  },[])

  const deleteUser = (id) => {
    const filteredUsers = userDetails.filter(user => user.id !== id);
    setUserDetails(filteredUsers);
  }

  const editUser = (id) => {
    setIsModalOpen(true);
    setEditUserId(id);
  }

  const updateUser = (updatedUser) => {
    const updatedUsers = userDetails.map(user => {
      if(user.id === editUserId){
        return {...user, ...updatedUser};
      }
      return user;
    });
    setUserDetails(updatedUsers);
    setIsModalOpen(false);
    setEditUserId(null);
  }

  const loadingElement = () => (
    <div className="spinner">
      <div className="bounce1"></div>
      <div className="bounce2"></div>
      <div className="bounce3"></div>
    </div>
  );

  const failureElement = () => (
    <div>
      <h2>Failed to fetch user details</h2>
    </div>
  );

  const successElement = () => {
    return(
      <div>
        <Row gutter={[16, 16]}>
        {userDetails.map((user) => (
          <Col key={user.id} xs={24} sm={12} md={8} lg={6}>
            <Card user={user} onDelete={deleteUser} onEdit={editUser} />
          </Col>
        ))}
      </Row>
      {isModalOpen && <Modal user={userDetails.find(user => user.id === editUserId)} onClose={() => setIsModalOpen(false)} onSave={updateUser} />}
      </div>
    )
  }

  return(
    <div>
      {status === statusConstants.LOADING && loadingElement()}
      {status === statusConstants.SUCCESS && successElement()}
      {status === statusConstants.FAILURE && failureElement()}
    </div>
  )
}

export default App;