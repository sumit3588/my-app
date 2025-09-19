import React, { useEffect, useState } from 'react'
import { api_url } from '../helpers/apiHelper'

const UsersManagement = () => {
    const [refresh, setRefresh] = useState(false);
    const [allUsers, setAllUsers] = useState([]);
    const getAllUsers = async () => {
        const response = await fetch(`${api_url}/api/get-all-users`);
        const result = await response.json();

        if (result.status == 201) {
            setAllUsers(result.data)
        } else {
            setAllUsers([])
        }
    }

    useEffect(() => {
        getAllUsers();
        setRefresh(false)
    }, [refresh])

    const userDelete = async (id) => {
        var result = confirm("Are you sure you want to delete this user?");
        if (result) {
            const response = await fetch(`${api_url}/api/admins/delete-users/${id}`);
            const result = await response.json();

            if (result.status == 201) {
                alert(result.message);
                setRefresh(true)
            } else {
                alert(result.message)
            }
        } else {
            // User clicked "Cancel", do nothing
            alert("Deletion cancelled.");
        }
    }

    return (
        <div>
            <h2>Users Management</h2>
            <div className="card p-3">
                <table class="table table-bordered">
                    <thead>
                        <tr>
                            <th scope="col">#</th>
                            <th scope="col">Name</th>
                            <th scope="col">EMail / Mobile No.</th>
                            <th scope="col">Gender</th>
                            <th scope="col">Image </th>
                            <th scope="col">Address</th>
                            <th scope="col">Delete users</th>
                            <th scope="col">Action</th>
                        </tr>
                    </thead>
                    <tbody>
                        {
                            allUsers && allUsers.map((item, index) => (
                                <tr key={index + 1}>
                                    <th>{index + 1}</th>
                                    <td><p className='mb-0 fw-bold'>{item.name}</p>
                                        <p className='mb-0'>{item.college}</p></td>
                                    <td><p className='mb-0'>{item.email}</p>
                                        <p className='mb-0'>{item.mobile}</p></td>
                                    <td><p className='mb-0'>{item.gender}</p>
                                        <p className='mb-0'>{item.date_of_birth}</p></td>
                                    <td><img src={`${api_url}/public/${item.profile_image}`} width={50} alt="" /></td>
                                    <td>{item.address}</td>
                                    <td>
                                        <button className='btn btn-danger' onClick={() => userDelete(item.id)}>Delete</button>
                                    </td>
                                </tr>

                            ))
                        }
                    </tbody>
                </table>
            </div>
        </div>
    )
}

export default UsersManagement
