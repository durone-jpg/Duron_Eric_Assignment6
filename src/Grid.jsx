import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import Typography from '@mui/material/Typography'
import Grid from '@mui/material/Grid'

function ProductCard({ product }) {
    return (
        <Card sx={{ maxWidth: 275 }}>
            <CardContent>
                <Typography>
                    <img src={product.image} width ='100'/>
                </Typography>
                <Typography variant="h6" gutterBottom>
                 {product.title}
                  </Typography>
                <Typography>
                    {product.category}
                </Typography>
                 <Typography variant="button" gutterBottom sx={{ display: 'block' }}>
                   ${product.price} 
                 </Typography>
                 <Typography>
                    Rating {product.rating.rate}
                 </Typography>
            </CardContent>
        </Card>
    )
}


export default function ProductGrid({ products }) {
    return (
        <Grid container rowSpacing={1} >
            {// Fill out card args 
                products.map(product => (
                    <Grid size={3} key={product.id}>
                        <ProductCard product={product} />
                    </Grid>
                ))
            }
        </Grid>

    )

}