import {
  Accordion,
  AccordionSummary,
  AccordionDetails,
  Stack,
  Typography,
} from "@mui/material";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import ChecklistItemCard from "../ChecklistItemCard";

const ChecklistSection = ({ section, items, onAnswerChange }: any) => {
  return (
    <Accordion
      sx={{
        mb: 1.5,
        borderRadius: 2,
        overflow: "hidden",
        border: "1px solid rgba(0,0,0,0.1)",
      }}
    >
      <AccordionSummary
        expandIcon={<ExpandMoreIcon />}
        sx={{
          backgroundColor: "rgba(99,102,241,0.1)",
        }}
      >
        <Typography
          variant="subtitle1"
          fontWeight={700}
          sx={{ color: "#4F46E5" }}
        >
          {section}
        </Typography>
      </AccordionSummary>

      <AccordionDetails sx={{ backgroundColor: "rgba(0,0,0,0.02)" }}>
        <Stack spacing={2}>
          {items.map((item: any) => (
            <ChecklistItemCard
              key={item.id}
              item={item}
              onChange={(answer: any) => onAnswerChange(item, answer)}
            />
          ))}
        </Stack>
      </AccordionDetails>
    </Accordion>
  );
};

export default ChecklistSection;
