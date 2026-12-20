'use client';
import { fetchFurnitureSingleProduct } from '@/src/services/proudctApi';
import { SingleProductResponse } from '@/src/types/productInterface';
import { useQuery, UseQueryResult } from '@tanstack/react-query';

const useFurnitureSingeProductHook = (id: string) => {
	const {
		data,
		isError,
		isFetching,
		error,
		refetch,
	}: UseQueryResult<SingleProductResponse, Error> = useQuery({
		queryKey: ['furnitureSingleProduct', id],
		queryFn: () => fetchFurnitureSingleProduct(id),
		staleTime: 60_000,
	});

	return {
		data,
		isError,
		isFetching,
		error,
		retryProduct: () => {
			void refetch();
		},
	};
};

export default useFurnitureSingeProductHook;
