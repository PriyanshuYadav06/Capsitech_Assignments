import React, { useState } from "react";
import { Form, Input, Button, Card, Typography } from "antd";
const { Title } = Typography;
export default function App() {
  const [form] = Form.useForm();
  const handleSubmit = (values) => {
    console.log("Submitted Values:", values);
    form.resetFields();
  };
  return (
    <div
      className="h-[100vh] 
    w-[90vw]
    bg-gray-100 flex items-center justify-center p-4"
    >
      <Card className="w-[60%] shadow-lg">
        <Title className="text-center" level={2} italic>
          Contact Us
        </Title>
        <Form layout="vertical" form={form} onFinish={handleSubmit}>
          <Form.Item
            label="Name"
            name="name"
            rules={[{ required: true, message: "Please enter your name" }]}
          >
            <Input placeholder="Your Name" />
          </Form.Item>
          <Form.Item
            label="Email"
            name="email"
            rules={[
              { required: true, message: "Please enter your email" },
              { type: "email", message: "Please enter a valid email" },
            ]}
          >
            <Input placeholder="Your Email" />
          </Form.Item>
          <Form.Item
            label="Message"
            name="message"
            rules={[{ required: true, message: "Please enter your message" }]}
          >
            <Input.TextArea rows={10} placeholder="Your Message" />
          </Form.Item>

          <Form.Item>
            <Button type="primary" htmlType="submit" className="w-full">
              Submit
            </Button>
          </Form.Item>
        </Form>
      </Card>
    </div>
  );
}
