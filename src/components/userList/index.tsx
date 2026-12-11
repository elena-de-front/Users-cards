import style from "./userList.module.scss";
import User from "../user";

interface IUser {
	name: string;
	email: string;
	phone: string;
	address: IAddress;
	id: number;
}

interface IAddress {
	city: string;
	street: string;
	suite: string;
}

interface IProps {
	users: IUser[];
	onDelete: (id: number) => void;
}

export default function UserList({ users, onDelete }: IProps) {
	return (
		<ul className={style.items}>
			{users.map((item) => (
				<User key={item.id} user={item} onDelete={onDelete} />
			))}
		</ul>
	);
}
