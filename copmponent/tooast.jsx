import Alert from "@mui/material/Alert";
import Stack from "@mui/material/Stack";

export default function FilledAlerts({mseges}) {
  return (
    <Stack sx={{ width: "300px" }} spacing={2}>
      <Alert variant="filled" severity="success">
        {mseges}
      </Alert>
    </Stack>
  );
}
