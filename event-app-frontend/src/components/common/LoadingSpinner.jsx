import { CircularProgress, Box } from '@mui/material';

export default function LoadingSpinner() {
  return (
    <Box className="flex justify-center items-center min-h-[400px]">
      <CircularProgress className="text-purple-600" size={60} />
    </Box>
  );
}
