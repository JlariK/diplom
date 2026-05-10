import React, { useContext } from 'react';
import { Context } from '../index';
import Container from 'react-bootstrap/Container';
import Nav from 'react-bootstrap/Nav';
import Navbar from 'react-bootstrap/Navbar';
import { ADMIN_ROUTE, LOGIN_ROUTE, SHOP_ROUTE } from '../utils/const';
import { NavLink } from 'react-router-dom';
import { Button } from 'react-bootstrap'
import { observer } from 'mobx-react-lite';
import { useNavigate } from 'react-router-dom';

const NavBar = observer(() => {
    const {user} = useContext(Context)
    const navigate = useNavigate()

    const logOut = () => {
      user.setUser({})
      user.setIsAuth(false)
    }

    return (
         <Navbar bg="dark" data-bs-theme="dark">
        <Container>
          <NavLink style={{color: 'white'}} to={SHOP_ROUTE}>КупиДейвайс</NavLink>
          {user.isAuth ? 
          <Nav style={{color: 'white'}}>
            <Button variant={"outline-light"} onClick={() => navigate(ADMIN_ROUTE)}>Админ панель</Button>
            <Button variant={"outline-light"} onClick={() => logOut()} className="ms-3">Выйти</Button>
          </Nav>
          :
          <Nav className="ml-auto"  style={{color: 'white'}}>
            <Button variant={'outline-light'} onClick={() => navigate(LOGIN_ROUTE)}>Авторизация</Button>
          </Nav>
          }
        </Container>
      </Navbar>
    );
});

export default NavBar;
