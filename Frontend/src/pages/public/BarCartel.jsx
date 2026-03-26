import React from 'react'
import BarCartel1 from '../../components/BarCartel/BarCartel1';
import CartelEventPackages from '../../components/BarCartel/CartelEventPackages';
import WorkInAction from '../../components/BarCartel/WorkInAction';
import Inquirey from '../../components/BarCartel/Inquirey'; 
import BodyFooter from '../../components/BodyFooter';


const BarCartel = () => {
  return (
    <>
    <BarCartel1 />
    <CartelEventPackages />
    <WorkInAction />
    <BodyFooter />
    <Inquirey />
    </>
  )
}

export default BarCartel