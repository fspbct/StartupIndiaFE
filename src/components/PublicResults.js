import React from "react";
import { List, ListItem, ListItemText, Typography } from "@mui/material";

export default function PublicResults({ winners }) {
  if (!winners || winners.length === 0) {
    return <Typography>No winners announced.</Typography>;
  }

  return (
    <List>
      {winners.map((winner) => (
        <ListItem key={winner.id} divider>
          <ListItemText
            primary={winner.name}
            secondary={winner.tag ? `Tag: ${winner.tag}` : null}
          />
        </ListItem>
      ))}
    </List>
  );
}
