import { Badge, Divider, IconButton, Toolbar, Typography } from '@mui/material';
import React, { useState } from 'react';
import MenuIcon from '@mui/icons-material/Menu';
import NotificationsIcon from '@mui/icons-material/Notifications';
import AccountCircleIcon from '@mui/icons-material/AccountCircle';import Box from '@mui/material/Box';
import Drawer from '@mui/material/Drawer';
import List from '@mui/material/List';

import ListItem from '@mui/material/ListItem';
import ListItemButton from '@mui/material/ListItemButton';
import ListItemIcon from '@mui/material/ListItemIcon';
import ListItemText from '@mui/material/ListItemText';
import InboxIcon from '@mui/icons-material/MoveToInbox';
import MailIcon from '@mui/icons-material/Mail';

const Header = () => {
    const [open, setOpen] = useState(false);

    const toggleDrawer = (state) => () => {
        setOpen(state);
    };const DrawerList = (
    <Box sx={{ width: 250 }} role="presentation" onClick={toggleDrawer(false)}>
      <List>
        {['Inbox', 'Starred', 'Send email', 'Drafts'].map((text, index) => (
          <ListItem key={text} disablePadding>
            <ListItemButton>
              <ListItemIcon>
                {index % 2 === 0 ? <InboxIcon /> : <MailIcon />}
              </ListItemIcon>
              <ListItemText primary={text} />
            </ListItemButton>
          </ListItem>
        ))}
      </List>
      <Divider />
      <List>
        {['All mail', 'Trash', 'Spam'].map((text, index) => (
          <ListItem key={text} disablePadding>
            <ListItemButton>
              <ListItemIcon>
                {index % 2 === 0 ? <InboxIcon /> : <MailIcon />}
              </ListItemIcon>
              <ListItemText primary={text} />
            </ListItemButton>
          </ListItem>
        ))}
      </List>
    </Box>
  );

    return (
        <>
            <Toolbar>
                {/* Menu Icon with Drawer */}
                <IconButton >
                    <MenuIcon onClick={toggleDrawer(true)}/>
                </IconButton>

               
                <Typography sx={{ flexGrow: 1 }} variant='h6'>MUI Blogs</Typography>

                {/* Notifications */}
                <IconButton color='inherit'>
                    <Badge badgeContent={6} color='error'>
                        <NotificationsIcon />
                    </Badge>
                </IconButton>

                {/* Account */}
                <IconButton>
                    <Badge>
                        <AccountCircleIcon />
                    </Badge>
                </IconButton>
            </Toolbar>

            <Divider />

            <Toolbar sx={{ fontSize: 20, justifyContent: 'center' }}>
                Express your thought as blog here in MUI blog
            </Toolbar>
            <Drawer open={open} onClose={toggleDrawer(false)}>
        {DrawerList}
      </Drawer>
        </>
    );
};

export default Header;
