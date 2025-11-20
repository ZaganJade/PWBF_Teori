import React, { Component } from 'react'

class BlankPage extends Component {
  render() {
    return (
      <div className="content-wrapper">

        <div className="page-header">
          <h3 className="page-title"> Dashboard </h3>
          <nav aria-label="breadcrumb">
            <ol className="breadcrumb">
              <li className="breadcrumb-item"><a href="/">Home</a></li>
              <li className="breadcrumb-item active" aria-current="page">
              Dashboard
              </li>
            </ol>
          </nav>
        </div>

        {/* CARD */}
        <div className="card">
          <div className="card-body">
            <h4 className="card-title">KOSONGANNNNN DIISI APAYCHHH</h4>
            <p>Halaman ini sudah menggunakan Template dari Purple</p>
          </div>
        </div>

      </div>
    )
  }
}

export default BlankPage
