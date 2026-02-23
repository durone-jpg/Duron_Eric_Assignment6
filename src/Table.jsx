import './App.css'; // Import your CSS file
function Table({products} ) {
    return (
        <table>
            <thead>
                <tr>
                    <th>ID</th>
                    <th>Title</th>
                    <th>Price</th>
                    <th>Description</th>
                    <th>Category</th>
                    <th>Rating</th>
                    <th>Stock</th>
                    <th>Image</th>
                </tr>
            </thead>
            <tbody>
                {
                    products.map(product => (
                        <tr key={product.id}>
                            <td>{product.id}</td>
                            <td>{product.title}</td>
                            <td>{product.price}</td>
                            <td>{product.description}</td>
                            <td>{product.category}</td>
                            <td>{product.rating.rate}</td>
                            <td>100</td>
                            <td><img src={product.image} width ='100'/></td>
                        </tr>
                    ))
                }
            </tbody>

        </table>
    )

};

export default Table
