/*
 Git setup (run in your terminal)

 1) Set globally (applies to all repos on this machine):
    git config --global user.name "Your Name"
    git config --global user.email "you@example.com"

 2) Or set per-repository (run inside the repo folder):
    git config user.name "Your Name"
    git config user.email "you@example.com"

 3) Verify:
    git config --list
    git config user.name
    git config user.email

 Notes:
 - Replace "Your Name" and "you@example.com" with your real name and email.
 - If you're using GitHub Desktop or VS Code, they also provide UI settings for name/email.
*/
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