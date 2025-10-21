import { useForm } from 'react-hook-form'
import './App.css'
import LoginForm from './components/Forms/LoginForm'
import RegisterForm from './components/Forms/RegisterForm'
import ForgotPasswordForm1 from './components/Forms/ForgotPasswordForm1'
import ForgotPasswordForm2 from './components/Forms/ForgotPasswordForm2'

function App() {
	return (
		<>
			<div className='title-container'>
				<h1>Welcome to <span>E'Shop</span>!</h1>
			</div>
			<div className='main-container'>
				<img style={{zIndex: 2}} src="src/assets/picture.svg"/>
				{/* <LoginForm/> */}
				{/* <RegisterForm/> */}
				<ForgotPasswordForm1/>
				{/* <ForgotPasswordForm2/> */}
			</div>
		</>
	)
}

export default App
