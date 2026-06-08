export default function Homepage() {
	return (
		<>
			<div
				className="flex items-start justify-center min-h-screen text-center pt-40"
				style={{ paddingTop: '40vh', minHeight: '100vh' }} // fallback if Tailwind isn't configured
			>
				<h1>Hello, Developer</h1>
				<h2>let's learn</h2>
			</div>
		</>
	)
}