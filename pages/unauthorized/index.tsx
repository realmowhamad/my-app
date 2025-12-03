import Unauthorized_Component from '@/components/(UI_Components)/Unauthorized_Component'
import MainpageLayout from '@/Layout/MainpageLayout/MainpageLayout'
import React from 'react'

function index() {
  return (
   <MainpageLayout>
    <Unauthorized_Component />
   </MainpageLayout>
  )
}

export default index