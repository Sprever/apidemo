import { useEffect, useState } from "react";
import './RestAPI.css';

export function RestAPI() {

    const api="https://jsonplaceholder.typicode.com/users";
    const [users,setUsers]=useState([])
    // axios
    useEffect(()=> 
        {
            fetch(api)
            .then(res=>res.json())
            .then(data => setUsers(data))
        },[])

    return (
        <div>
            <h1> REST API</h1>  
            <div>
                <table border="1">
                    <thead>
                        <tr>
                            <th>ID</th>
                            <th>Name</th>
                            <th>Username</th>
                            <th>Emai</th>
                        </tr>
                    </thead>
                    <tbody>
                        {users.map(user=>
                            (
                                <tr>
                                    <td>{user.id}</td>
                                    <td>{user.name}</td>
                                    <td>{user.username}</td>
                                    <td>{user.email}</td>
                                </tr>

                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    
    );

}