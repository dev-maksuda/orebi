import React from 'react'
import Container from '../../components/common/Container'
import BreadCrumb from '../../components/common/BreadCrumb'

const LoginIndex = () => {
  return (
    <section>
        <Container>
            <BreadCrumb label="login" url="/login" />
        </Container>
    </section>
  )
}

export default LoginIndex
