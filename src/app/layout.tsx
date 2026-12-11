import "./global.scss";

export default function RootLayout({ children }: LayoutProps<"/">) {
	return (
		<html lang='en'>
			<body>
				<main>{children}</main>
			</body>
		</html>
	);
}
