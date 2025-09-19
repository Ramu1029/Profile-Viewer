import React, { useState, useEffect } from "react";
import { Modal, Form, Input, Button } from "antd";

function ProfileEditModal({ isOpen, onClose, user, onSave }) {
  const [form] = Form.useForm();
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (user && isOpen) {
      form.setFieldsValue({
        name: user.name,
        email: user.email,
        phone: user.phone,
        website: user.website,
        companyName: user.company,
      });
    }
  }, [user, isOpen, form]);

  const handleSave = async () => {
    try {
      setLoading(true);
      const values = await form.validateFields();

      if (user) {
        const updatedUser = {
          ...user,
          name: values.name,
          email: values.email,
          phone: values.phone,
          website: values.website,
          company: values.companyName,
        };

        onSave(updatedUser);
        onClose();
      }
    } catch (error) {
      console.error("Validation failed:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleCancel = () => {
    form.resetFields();
    onClose();
  };

  return (
    <Modal
      title="Edit User Profile"
      open={isOpen}
      onCancel={handleCancel}
      footer={null}
      width={500}
    >
      <Form form={form} layout="vertical">
        <Form.Item
          label="Full Name"
          name="name"
          rules={[{ required: true, message: "Please enter the full name!" }]}
        >
          <Input placeholder="Enter full name" />
        </Form.Item>

        <Form.Item
          label="Email"
          name="email"
          rules={[
            { required: true, message: "Please enter the email!" },
            { type: "email", message: "Please enter a valid email!" },
          ]}
        >
          <Input placeholder="Enter email address" />
        </Form.Item>

        <Form.Item
          label="Phone"
          name="phone"
          rules={[{ required: true, message: "Please enter the phone number!" }]}
        >
          <Input placeholder="Enter phone number" />
        </Form.Item>

        <Form.Item label="Website" name="website">
          <Input placeholder="Enter website URL" />
        </Form.Item>

        <Form.Item label="Company" name="companyName">
          <Input placeholder="Enter company name" />
        </Form.Item>

        <div style={{ display: "flex", gap: "12px", marginTop: "20px" }}>
          <Button onClick={handleCancel} style={{ flex: 1 }}>
            Cancel
          </Button>
          <Button
            type="primary"
            loading={loading}
            onClick={handleSave}
            style={{ flex: 1 }}
          >
            Save Changes
          </Button>
        </div>
      </Form>
    </Modal>
  );
}

export default ProfileEditModal;
