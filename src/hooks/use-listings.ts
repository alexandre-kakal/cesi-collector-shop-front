import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import {
  listingService,
  type ListingFilters,
} from "@/services/listing.service";

export const listingKeys = {
  all: ["listings"] as const,
  lists: () => [...listingKeys.all, "list"] as const,
  list: (filters?: ListingFilters) =>
    [...listingKeys.lists(), filters] as const,
  details: () => [...listingKeys.all, "detail"] as const,
  detail: (id: string) => [...listingKeys.details(), id] as const,
};

export function useListings(filters?: ListingFilters) {
  return useQuery({
    queryKey: listingKeys.list(filters),
    queryFn: () => listingService.findAll(filters),
  });
}

export function useListing(id: string) {
  return useQuery({
    queryKey: listingKeys.detail(id),
    queryFn: () => listingService.findOne(id),
    enabled: !!id,
  });
}

export function useCreateListing() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: listingService.create,
    onSuccess: () => {
      toast.success("Annonce créée avec succès");
      queryClient.invalidateQueries({ queryKey: listingKeys.lists() });
    },
    onError: () => {
      toast.error("Erreur lors de la création");
    },
  });
}

export function useUpdateListing() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({
      id,
      data,
    }: {
      id: string;
      data: {
        title?: string;
        description?: string;
        price?: number;
        categoryId?: string;
      };
    }) => listingService.update(id, data),
    onSuccess: (_, { id }) => {
      toast.success("Annonce modifiée avec succès");
      queryClient.invalidateQueries({ queryKey: listingKeys.detail(id) });
      queryClient.invalidateQueries({ queryKey: listingKeys.lists() });
    },
    onError: () => {
      toast.error("Erreur lors de la modification");
    },
  });
}

export function useDeleteListing() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: listingService.delete,
    onSuccess: () => {
      toast.success("Annonce supprimée avec succès");
      queryClient.invalidateQueries({ queryKey: listingKeys.lists() });
    },
    onError: () => {
      toast.error("Erreur lors de la suppression");
    },
  });
}
