import React, { Component } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom';
import './Admin.scss';

class Admin extends React.Component {
    constructor(props) {
        super(props);
        this.state = {
            data: [],
            stt: null,
            Username: "",
            Password: "",
            Note: "",
            Role: "",
            Avatar: "",
            editingUser: null
        };
    }

    componentDidMount() {
        axios
            .get("https://676a0a7c863eaa5ac0dd326f.mockapi.io/User")
            .then(response => {
                console.log(response.data);
                this.setState({ data: response.data });
            })
            .catch(error => {
                console.log(error);
            });
    }

    handleDelete = (id) => {
        axios
            .delete(`https://676a0a7c863eaa5ac0dd326f.mockapi.io/User/${id}`)
            .then(response => {
                console.log('Deleted:', response);
                this.setState(prevState => ({
                    data: prevState.data.filter(user => user.id !== id)
                }));
            })
            .catch(error => {
                console.error('There was an error deleting the user!', error);
            });
    }

    handleAddOrEdit = (e) => {
        e.preventDefault();
        const { Username, Password, Note, Role, Avatar, editingUser } = this.state;

        const userData = { Username, Password, Note, Role, Avatar };
        
        if (editingUser) {

            axios
                .put(`https://676a0a7c863eaa5ac0dd326f.mockapi.io/User/${editingUser.id}`, userData)
                .then(response => {
                    this.setState(prevState => ({
                        data: prevState.data.map(user =>
                            user.id === editingUser.id ? response.data : user
                        ),
                        editingUser: null,
                        Username: '',
                        Password: '',
                        Note: '',
                        Role: '',
                        Avatar: ''
                    }));
                })
                .catch(error => {
                    console.log('Error editing user:', error);
                });
        } else {

            axios
                .post("https://676a0a7c863eaa5ac0dd326f.mockapi.io/User", userData)
                .then(response => {
                    this.setState(prevState => ({
                        data: [...prevState.data, response.data],
                        Username: '',
                        Password: '',
                        Note: '',
                        Role: '',
                        Avatar: ''
                    }));
                })
                .catch(error => {
                    console.log('Error adding user:', error);
                });
        }
    }

    handleEdit = (user) => {
        this.setState({
            editingUser: user,
            Username: user.Username,
            Password: user.Password,
            Note: user.Note,
            Role: user.Role,
            Avatar: user.Avatar
        });
    }

    render() {
        return (
            <div className="table-container">
                <h1>Danh sách Member</h1>

                <form onSubmit={this.handleAddOrEdit}>
                    <input
                        type="text"
                        placeholder="Username"
                        value={this.state.Username}
                        onChange={(e) => this.setState({ Username: e.target.value })}
                    />
                    <input
                        type="password"
                        placeholder="Password"
                        value={this.state.Password}
                        onChange={(e) => this.setState({ Password: e.target.value })}
                    />
                    <input
                        type="text"
                        placeholder="Note"
                        value={this.state.Note}
                        onChange={(e) => this.setState({ Note: e.target.value })}
                    />
                    <input
                        type="text"
                        placeholder="Role"
                        value={this.state.Role}
                        onChange={(e) => this.setState({ Role: e.target.value })}
                    />
                    <input
                        type="text"
                        placeholder="Avatar URL"
                        value={this.state.Avatar}
                        onChange={(e) => this.setState({ Avatar: e.target.value })}
                    />
                    <button type="submit" className={this.state.editingUser ? "edit" : "add"}>
                        {this.state.editingUser ? 'Save Changes' : 'Add User'}
                    </button>
                </form>

                {this.state.data.length === 0 ? (
                    <div>Không có dữ liệu</div>
                ) : (
                    <table>
                        <thead>
                            <tr>
                                <th>ID</th>
                                <th>Username</th>
                                <th>Password</th>
                                <th>Note</th>
                                <th>Role</th>
                                <th>Avatar</th>
                                <th>Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {this.state.data.map((user) => (
                                <tr key={user.id}>
                                    <td>{user.id}</td>
                                    <td>{user.Username}</td>
                                    <td>{user.Password}</td>
                                    <td>{user.Note}</td>
                                    <td>{user.Role}</td>
                                    <td><img src={user.Avatar} alt={user.Username} width="50" /></td>
                                    <td>
                                        <button onClick={() => this.handleEdit(user)} className="edit">Edit</button>
                                        <button onClick={() => this.handleDelete(user.id)} className="delete">Delete</button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                )}

                <div className="button-container">
                    <Link to="/home">
                        <button className="btn-go-home">Go to Home</button>
                    </Link>
                </div>
            </div>
        );
    }
}

export default Admin;