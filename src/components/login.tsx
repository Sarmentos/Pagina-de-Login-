import{ useState } from 'react';

interface Props {
  onLogin?: () => void;
}

function Login({ onLogin }: Props) {
  const [email, setEmail] = useState<string>('');
  const [senha, setSenha] = useState<string>('');

  const handleSubmit = () => {
    console.log('Email:', email, 'Senha:', senha);
    if (email === 'user@exemplo.com' && senha === '12345') {
      if (onLogin) {
        onLogin();
      } else {
        alert('Login realizado com sucesso!');
      }
    } else {
      alert('Email ou senha incorretos!');
    }
  };

  return (
    <div className="login-container">
      <div className="stars-wrapper">
        <div className="stars"></div>
        <div className="stars2"></div>
        <div className="stars3"></div>
      </div>
      <div className="login-card-wrapper">
        <div className="login-card">
          <div className="login-header">
            <h2>Conecte-s</h2>
            <div className="header-line"></div>
          </div>

          <div className="login-form">
            <div className="form-group">
              <label htmlFor="email">E-mail</label>
              <input
                type="email"
                id="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                placeholder="seu@email.com"
              />
            </div>

            <div className="form-group">
              <label htmlFor="senha">Senha</label>
              <input
                type="password"
                id="senha"
                value={senha}
                onChange={(e) => setSenha(e.target.value)}
                required
                placeholder="••••••••"
              />
            </div>

            <button onClick={handleSubmit} className="login-button">
              Entrar
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Login;