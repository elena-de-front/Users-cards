import style from "./user.module.scss";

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
	user: IUser;
	onDelete: (id: number) => void;
}

export default function User({ user, onDelete }: IProps) {
	return (
		<li className={style.card}>
			<p className={style.name}>name: {user.name}</p>
			<p className={style.email}>email: {user.email}</p>
			<p className={style.phone}>phone: {user.phone}</p>
			<ul className={style.address}>
				<li>city: {user.address.city}</li>
				<li>street: {user.address.street}</li>
				<li>suite: {user.address.suite}</li>
			</ul>
			<button className={style.delete} onClick={() => onDelete(user.id)}>
				Delete
			</button>
		</li>
	);
}
