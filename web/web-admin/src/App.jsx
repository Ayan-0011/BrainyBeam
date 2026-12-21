
import { useState } from "react";

import Header from "../../shared-ui/components/Header";
import Footer from "../../shared-ui/components/Footer";
import Button from "../../shared-ui/components/Button";
import Input from "../../shared-ui/components/Input";
import Modal from "../../shared-ui/components/Modal";
import StickyCallButton from "../../shared-ui/components/StickyCallButton";

function App() {
  const [modalOpen, setModalOpen] = useState(false);
  const [name, setName] = useState("");

  const links = [
    { label: "Home", href: "/" },
    { label: "About", href: "/about" },
    { label: "Services", href: "/services" },
    { label: "Contact", href: "/contact" },
  ];

  return (
    <>
      <Header logo="Admin" links={links} />


      <main className="mx-auto max-w-7xl space-y-8 px-5 py-16">
        <h1 className="text-4xl font-bold">
          Shared UI Components
        </h1>

        <Input label="Your Name" name="name" placeholder="Enter your name" value={name}
          onChange={(e) => setName(e.target.value)} />

        <div className="flex flex-wrap gap-4">
          <Button onClick={() => setModalOpen(true)}>
            Open Modal
          </Button>

          <Button variant="outline">
            Secondary Button
          </Button>
        </div>

        <Modal isOpen={modalOpen}
          onClose={() => setModalOpen(false)}
          title="Welcome" >

          <p className="text-gray-600">
            Shared modal component is working!
          </p>

          <Button className="mt-5"
            onClick={() => setModalOpen(false)}>
            Close
          </Button>
        </Modal>
      </main>

      <Footer brand="Admin" />

      <StickyCallButton />
    </>
  );
}

export default App;
