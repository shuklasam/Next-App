// app/components/Signup.tsx (or wherever you keep components)
"use client";

import * as React from "react";
import {
  Box,
  Paper,
  TextField,
  Button,
  Card,
  Typography,
  Stack,
} from "@mui/material";

// we are passing props as a function here for signup component- 
export function Signup(props: {onClick: (email: string, password: string) => void}) {
    const [email, setEmail] = React.useState("");
    const [password, setPassword] = React.useState("");

  return (
    <div>
            <div style={{
                paddingTop: 150,
                marginBottom: 10,
                display: "flex",
                justifyContent: "center"
            }}>
                <Typography variant={"h6"}>
                Welcome to Coursera. Sign up below
                </Typography>
            </div>
        <div style={{display: "flex", justifyContent: "center"}}>
            <Card variant={"outlined"} style={{width: 400, padding: 20}}>
                <TextField
                    onChange={(event) => {
                        setEmail(event.target.value);
                    }}
                    fullWidth={true}
                    label="Email"
                    variant="outlined"
                />
                <br/><br/>
                <TextField
                    onChange={(e) => {
                        setPassword(e.target.value);
                    }}
                    fullWidth={true}
                    label="Password"
                    variant="outlined"
                    type={"password"}
                />
                <br/><br/>

                <Button
                    size={"large"}
                    variant="contained"
                    onClick={async() => {
                        props.onClick(email, password); // see here ui is getting shared but not the functionality of the component
                    }}

                > Signup</Button>
            </Card>
        </div>
    </div>
  );
}
