import ExchangeCard from "../components/ExchangeCard";

const MyExchanges = () => {
  const exchanges = [
    // TODO (Blockchain): Replace with contract.getExchange(...)

    {
      id: 1,
      skillTitle: "React Mentoring",
      requester: "0x2571762f82534927cb2E43973Aa7AB4F6FdD8C2E",
      provider: "0xBBB222",
      status: "REQUESTED"
    },
    {
      id: 2,
      skillTitle: "UI Review",
      requester: "0x2571762f82534927cb2E43973Aa7AB4F6FdD8C2E",
      provider: "0xCCC333",
      status: "COMPLETED"
    },
    {
      id: 3,
      skillTitle: "Solidity Basics",
      requester: "0x2571762f82534927cb2E43973Aa7AB4F6FdD8C2E",
      provider: "0xDDD444",
      status: "RATED"
    }
  ];

  return (
    <div style={{ maxWidth: "900px" }}>
      <h2 style={{ fontSize: "32px", marginBottom: "6px" }}>
        My Exchanges
      </h2>

      <p style={{ color: "#94a3b8", marginBottom: "36px" }}>
        Track your skill exchange progress, completion, and ratings.
      </p>

      <div style={{ display: "flex", flexDirection: "column", gap: "26px" }}>
        {exchanges.map(exchange => (
          <ExchangeCard key={exchange.id} exchange={exchange} />
        ))}
      </div>
    </div>
  );
};

export default MyExchanges;
