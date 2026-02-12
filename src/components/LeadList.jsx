import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Spin } from "antd";
import api from "../api/leadApi";

export default function LeadList() {
  const navigate = useNavigate();

  const [leads, setLeads] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchLeads = async () => {
      try {
        const res = await api.get("/leads");
        setLeads(res.data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchLeads();
  }, []);

  return (
    <div className="container">
      <div className="card">

        <div className="header-row">
          <h2>Leads List</h2>

          <button
            type="button"
            className="secondary-btn"
            onClick={() => navigate("/")}
          >
            Create Lead
          </button>
        </div>

        <Spin spinning={loading} size="large">

          <table>
            <thead>
              <tr>
                <th>Name</th>
                <th>Email</th>
                <th>Source</th>
                <th>Date</th>
              </tr>
            </thead>

            <tbody>
              {leads.map((l) => (
                <tr key={l._id}>
                  <td>{l.name}</td>
                  <td>{l.email}</td>
                  <td>{l.source}</td>
                  <td>{new Date(l.created_at).toLocaleString()}</td>
                </tr>
              ))}
            </tbody>
          </table>

        </Spin>

      </div>
    </div>
  );
}
