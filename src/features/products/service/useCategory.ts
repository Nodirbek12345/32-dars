import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import type { ICategorys } from "../interface";
import { api } from "../../../shared/api";

const categoryKey: string = "categoryKey";

export const useCategory = () => {
  const queryClient = useQueryClient();
  const getCategory = () =>
    useQuery<any, ICategorys>({
      queryKey: [categoryKey],
      queryFn: () =>
        api
          .get("category")
          .then((res) => res.data)
          .then((data) => data.data),
      staleTime: 1000 * 60 * 5,
    });

  const createCategory = useMutation<any, any, any>({
    mutationFn: (body) => api.post("category", body),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [categoryKey] });
    },
  });

  const deleteCategory = useMutation<any, any, any>({
    mutationFn: (id: number) => api.delete(`category/${id}`),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [categoryKey] });
    },
  });

  const updateCategory = useMutation<any, any, { id: number; body: any }>({
    mutationFn: ({ id, body }) => api.patch(`category/${id}`, body),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [categoryKey] });
    },
  });

  return { getCategory, createCategory, deleteCategory, updateCategory };
};
