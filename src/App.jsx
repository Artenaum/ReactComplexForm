import { useState } from 'react'
import './App.css'

function App() {


	return (
		<>
			<div className='title-container'>
				<h1>Welcome to <span>E'Shop</span>!</h1>
			</div>
			<div className='main-container'>
				<img style={{zIndex: 2}} src="src/assets/picture.svg"/>
				<div className='form-container'>
					<h1>Sign In</h1>
					<form className='form'>
						<label className="form-label">Email:</label>
						<input className="form-input" type="email" placeholder="Email"/>
						<label className="form-label">Password:</label>
						<input className="form-input" type="password" placeholder="Password"/>
						<input type="submit" className='submit-button' value="Log In"/>
					</form>
					<div className="form-links-holder">
						<a className='form-link-1'>Create Account</a>
						<p>Or</p>
						<a className='form-link-2'>Forgot Password?</a>
					</div>
				</div>
			</div>
		</>
	)
}

export default App
