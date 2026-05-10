import { observer } from "mobx-react-lite";
import { Context } from "../index";
import { Card, Row } from "react-bootstrap";
import { useContext } from "react";

const BrandBar = observer(() => {
    const {device} = useContext(Context)

    return(
        <Row className="d-flex mt-4" style={{cursor:'pointer'}}>
            {device.brands.map(brand =>
                <Card
                    style={{width:150}}
                    key={brand.id}
                    className='p-2'
                    onClick={() => device.setSelectedBrand(brand)}
                    border={brand.id === device.selectedBrand.id ? 'danger' : 'light'}
                >
                    {brand.name}
                </Card>
            )}
        </Row>
    );
});

export default BrandBar;