import {
  Paper,
  Typography,
  ToggleButton,
  ToggleButtonGroup,
} from "@mui/material";

const ChecklistItemCard = ({ item, onChange }: any) => {
  return (
    <Paper
      variant="outlined"
      sx={{
        p: 2,
        borderRadius: 2,
        transition: "0.2s",
        "&:hover": { backgroundColor: "rgba(99,102,241,0.06)" },
      }}
    >
      <Typography variant="body2" fontWeight={600}>
        {item.id} — {item.question}
      </Typography>

      <ToggleButtonGroup
        value={item.answer}
        exclusive
        onChange={(_, value) => value && onChange(value)}
        size="small"
        sx={{ mt: 1 }}
      >
        <ToggleButton value="SIM">SIM</ToggleButton>
        <ToggleButton value="NAO">NÃO</ToggleButton>
        <ToggleButton value="NA">N/A</ToggleButton>
      </ToggleButtonGroup>
    </Paper>
  );
};

export default ChecklistItemCard;
