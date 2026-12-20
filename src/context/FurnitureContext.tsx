import React, {
	createContext,
	Suspense,
	useCallback,
	useContext,
	useEffect,
	useRef,
	useState,
} from 'react';
import { useQuery, UseQueryResult } from '@tanstack/react-query';
import { fetchFurnitureProduct } from '@/src/services/proudctApi';
import {
	ProductsParams,
	ProductResponse,
	ProductContextType,
} from '@/src/types/productInterface';
import { usePathname, useRouter, useSearchParams } from 'next/navigation';

export const FurnitureContext = createContext({} as ProductContextType);

export const FurnitureProviderComponent = ({
	children,
}: {
	children: React.ReactNode;
}) => {
	const pathname = usePathname();
	const { replace } = useRouter();
	const searchParams = useSearchParams();

	const [filters, setFilters] = useState<ProductsParams>({});
	const urlParamsRef = useRef(new URLSearchParams(searchParams.toString()));

	useEffect(() => {
		urlParamsRef.current = new URLSearchParams(searchParams.toString());
	}, [searchParams]);

	const { data, isFetching, isError, error, refetch }: UseQueryResult<ProductResponse> =
		useQuery({
			queryKey: ['Product', filters],
			queryFn: () => fetchFurnitureProduct(filters),
			staleTime: 30_000,
			placeholderData: (previousData) => previousData,
		});

	const handleFilterChange = useCallback((
		key: keyof ProductsParams,
		value: string | number | string[]
	) => {
		setFilters((currentFilters) => ({ ...currentFilters, [key]: value }));

		const params = new URLSearchParams(urlParamsRef.current);

		// If the value is present, set the key-value pair; otherwise, remove the key
		const hasValue = Array.isArray(value)
			? value.length > 0
			: value !== '' && value !== 0;
		if (hasValue) {
			params.set(String(key), String(value));
		} else {
			params.delete(key);
		}
		urlParamsRef.current = params;

		// Update the URL without scrolling
		replace(`${pathname}?${params.toString()}`, { scroll: false });
	}, [pathname, replace]);

	const resetFilters = () => {
		setFilters({});
		urlParamsRef.current = new URLSearchParams();
		replace(pathname);
	};

	return (
		<FurnitureContext.Provider
			value={{
				data,
				isFetching,
				isError,
				error,
				retryProducts: () => {
					void refetch();
				},
				filters,
				handleFilterChange,
				resetFilters,
			}}
		>
			{children}
		</FurnitureContext.Provider>
	);
};

export const FurnitureProvider = ({
	children,
}: {
	children: React.ReactNode;
}) => {
	return (
		<Suspense fallback={null}>
			<FurnitureProviderComponent>{children}</FurnitureProviderComponent>
		</Suspense>
	);
};

export const useGlobalFurnitureContext = () => {
	const context = useContext(FurnitureContext);
	if (!context) {
		throw new Error('useGlobalContext must be used within a FurnitureProvider');
	}
	return context;
};
