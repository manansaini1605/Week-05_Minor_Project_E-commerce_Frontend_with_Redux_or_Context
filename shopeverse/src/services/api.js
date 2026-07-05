const BASE_URL =
  'https://dummyjson.com/products';

const handleResponse = async (
  response
) => {
  if (!response.ok) {
    const errorData =
      await response.json();

    throw new Error(
      errorData.message ||
        'Something went wrong while fetching data.'
    );
  }

  return response.json();
};

export const fetchAllProducts =
  async () => {
    const response = await fetch(
      `${BASE_URL}?limit=100`
    );

    return handleResponse(response);
  };

export const fetchSingleProduct =
  async (productId) => {
    const response = await fetch(
      `${BASE_URL}/${productId}`
    );

    return handleResponse(response);
  };

export const fetchCategories =
  async () => {
    const response = await fetch(
      `${BASE_URL}/categories`
    );

    return handleResponse(response);
  };

export const searchProducts =
  async (query) => {
    const response = await fetch(
      `${BASE_URL}/search?q=${query}`
    );

    return handleResponse(response);
  };

export const fetchProductsByCategory =
  async (category) => {
    const response = await fetch(
      `${BASE_URL}/category/${category}`
    );

    return handleResponse(response);
  };