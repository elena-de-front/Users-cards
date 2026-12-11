"use client";

import UserList from "@/components/userList";
import { useEffect, useState } from "react";
import style from "./users.module.scss";

export interface IUser {
	name: string;
	email: string;
	phone: string;
	address: IAddress;
	id: number;
}

export interface IAddress {
	city: string;
	street: string;
	suite: string;
}

export default function UsersPage() {
	const [users, setUsers] = useState<IUser[]>([]);
	useEffect(() => {
		async function getUsers() {
			const resp = await fetch(
				"https://jsonplaceholder.typicode.com/users",
			);
			const objUsers = await resp.json();
			setUsers(objUsers);
			console.log(objUsers);
		}

		getUsers();
	}, []);

	function deleteUser(id: number) {
		const newUsers = users.filter((user) => user.id !== id);
		setUsers(newUsers);
	}

	return (
		<>
			<p className={style.quantity}>Quantity: {users.length}</p>
			<UserList users={users} onDelete={deleteUser} />
		</>
	);
}
