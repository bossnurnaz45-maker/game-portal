import './login.css'
import flower from '../../assets/flower.svg'

function Login() {
    return (
        <div className="LoginContent">
            <div className="loginLeft">
                <div className="loginLeft--innerBlock">
                    <h2 className='loginLeft--title'>Welcome</h2>
                    <p className='loginLeft--description'>
                        Today is a new day. It's your day. You shape it.
                        Sign in to start managing your projects.
                    </p>

                    <form className="loginLeft--authForm">
                      
                        <label 
                            htmlFor="email" 
                            className='loginLeft--authForm--label'
                        >
                            Email
                        </label>

                        <input 
                            id="email"
                            className='loginLeft--authForm--input'
                            type="email"
                            placeholder='Example@email.com'
                        />

                      
                        <label 
                            htmlFor="password" 
                            className='loginLeft--authForm--label'
                        >
                            Password
                        </label>

                        <input 
                            id="password"
                            className='loginLeft--authForm--input'
                            type="password"
                            placeholder='At least 8 characters'
                        />

                        <button type="submit" className='loginLeft--btn'>
                            Sign in
                        </button>
                    </form>
                </div>
            </div>

            <div className="loginImage">
                <img src={flower} alt="Flower illustration" />
            </div>
        </div>
    )
}

export default Login