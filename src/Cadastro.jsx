import React from 'react';
import './style-cadastro.css';

function Cadastro() {
    return (
        <section className='cadastro-container'>
            <img
                src='quadrada.png'
                alt="Cut! Logo"
                className="cadastro-logo"
                style={{ height: '130px' }}
            />
            <h2>Cadastro</h2>

            <form className='cadastro-form'>
                <div className='campo-nome'>
                    <label htmlFor="nome">Nome Completo</label>
                    <br />
                    <input
                        type="text"
                        id="nome"
                        placeholder="Insira seu nome completo"
                    />
                </div>

                <div className='campo-email'>
                    <label htmlFor="inserir-email">Email</label>
                    <br />
                    <input
                        type="email"
                        id='email'
                        placeholder='Insira seu e-mail'
                    />
                </div>

                <div className='campo-senha'>
                    <label htmlFor="senha">Crie uma senha</label>
                    <br />
                    <input
                        type="password"
                        id='password'
                        placeholder='Crie sua senha'
                    />
                </div>

                <div className='campo-confirmarSenha'>
                    <label htmlFor="confirmar-senha">Confirme sua senha</label>
                    <br />
                    <input
                        type="password"
                        id='password-confirm'
                        placeholder='Confirme sua senha'
                    />
                </div>

                <input
                    className='cadastro-button'
                    type="submit"
                    value="Cadastrar"
                />

            </form>
            <span>Já possui uma conta? <a href="./App.html">Faça login</a></span>

        </section>
    );
}

export default Cadastro;

