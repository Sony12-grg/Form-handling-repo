import React from 'react'
import { useGetProductsQuery } from '../products/productApi'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { useGetUsersQuery } from '../Users/userApi';

export default function Home() {
    const {isLoading, isError, data} = useGetProductsQuery(), 
    {isLoading: isUsersLoading, isError: isUsersError, data: usersData} = useGetUsersQuery();
    if(isLoading || isUsersLoading){
      return <div>Loading...</div>
    }
    if(isError || isUsersError){  
      return <div>Something went wrong...</div>
    }
      console.log(data);
      console.log(usersData);

    //user
  return (
    <div>
      {/* Products Section */}
      <div className='grid grid-cols-4 gap-4 mb-10'>
        {data.products.map((product) => (
          <Card key={product.id} size="sm" className="w-full max-w-sm mb-10">
            <CardHeader>
              <CardTitle className='text-center my-2 text-xl'>{product.title}</CardTitle>
              <CardDescription>{product.description}</CardDescription>
            </CardHeader>
            <CardContent>
              <p>Category: {product.category}</p>
              <p>Price: ${product.price}</p>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Users Section */}
      <div>
        <h1 className='text-2xl font-bold mb-4'>Users</h1>
        <div className='grid grid-cols-4 gap-4'>
          {usersData.map((user) => (
            <div key={user.id} className='border p-4 rounded-md'>
              <h2 className='text-lg font-semibold'>{user.name}</h2>
              <p>{user.email}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
