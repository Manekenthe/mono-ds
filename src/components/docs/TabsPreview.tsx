import * as React from 'react';
import { Tabs, TabsList, TabsTrigger, TabsContent } from '../ui/Tabs';

export function TabsDefault() {
  return (
    <Tabs defaultValue="overview" className="items-center">
      <TabsList>
        <TabsTrigger value="overview">Overview</TabsTrigger>
        <TabsTrigger value="analytics">Analytics</TabsTrigger>
        <TabsTrigger value="reports">Reports</TabsTrigger>
      </TabsList>
      <TabsContent value="overview">Key metrics and activity.</TabsContent>
      <TabsContent value="analytics">Traffic and usage trends.</TabsContent>
      <TabsContent value="reports">Custom team summaries.</TabsContent>
    </Tabs>
  );
}

export function TabsVertical() {
  return (
    <Tabs defaultValue="account" orientation="vertical">
      <TabsList>
        <TabsTrigger value="profile">Profile</TabsTrigger>
        <TabsTrigger value="account">Account</TabsTrigger>
        <TabsTrigger value="notifications">Notifications</TabsTrigger>
      </TabsList>
      <TabsContent value="profile">Name, avatar, and bio.</TabsContent>
      <TabsContent value="account">Email, password, and security.</TabsContent>
      <TabsContent value="notifications">Email and desktop alerts.</TabsContent>
    </Tabs>
  );
}

export function TabsUnderline() {
  return (
    <Tabs defaultValue="details" variant="underline" className="items-center">
      <TabsList>
        <TabsTrigger value="details">Details</TabsTrigger>
        <TabsTrigger value="activity">Activity</TabsTrigger>
        <TabsTrigger value="settings">Settings</TabsTrigger>
      </TabsList>
      <TabsContent value="details">Summary of the selected item.</TabsContent>
      <TabsContent value="activity">Recent changes and comments.</TabsContent>
      <TabsContent value="settings">Visibility and permissions.</TabsContent>
    </Tabs>
  );
}

export function TabsVerticalUnderline() {
  return (
    <Tabs defaultValue="general" variant="underline" orientation="vertical">
      <TabsList>
        <TabsTrigger value="general">General</TabsTrigger>
        <TabsTrigger value="members">Members</TabsTrigger>
        <TabsTrigger value="integrations">Integrations</TabsTrigger>
      </TabsList>
      <TabsContent value="general">Workspace name and URL.</TabsContent>
      <TabsContent value="members">People with access.</TabsContent>
      <TabsContent value="integrations">Connected apps and services.</TabsContent>
    </Tabs>
  );
}
