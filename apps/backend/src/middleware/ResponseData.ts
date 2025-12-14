export const ResponseData = <T>(
  data: T,
  status: 'SUCCESS' | 'FAILURE' = 'SUCCESS',
  code: number = 200,
): ResponseProps<T> => ({
  code,
  status,
  data,
});

export type ResponseProps<T> = {
  code: number;
  status: 'SUCCESS' | 'FAILURE';
  data: T;
};
