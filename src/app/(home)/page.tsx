"use client";

import { useEffect } from "react";

// useEffect

export default function HomePage() {
	useEffect(() => {
		async function loadPosts() {
			const resp = await fetch(
				"https://jsonplaceholder.typicode.com/posts",
			);
			const posts = await resp.json();
			console.log(posts);
		}

		loadPosts();
	}, []);

	return <></>;
}
